# GIAx Auth — finish setup (your steps)

The code, database schema (RLS), and premium login UI are done and deployed.
Email + password already works. To finish, do the steps below in the
**Supabase dashboard** (I can't handle provider secrets or click these for you).

Project: **giax** — `https://phxlopeebgrmpvjhpncp.supabase.co`

---

## 1. Point Supabase at your live site (REQUIRED for OAuth + email links)

Supabase → **Authentication → URL Configuration**

- **Site URL:** `https://giax.vercel.app`
- **Redirect URLs** (add both):
  - `https://giax.vercel.app/**`
  - `http://localhost:3000/**`   ← for local dev

Without this, OAuth logins and email-confirmation links redirect to the wrong
place.

---

## 2. Enable the OAuth providers

Supabase → **Authentication → Providers**. For each provider, register an app in
that provider's console, then paste the **Client ID** and **Client Secret** into
Supabase and toggle it on.

The **callback / redirect URL** every provider needs is the same:

```
https://phxlopeebgrmpvjhpncp.supabase.co/auth/v1/callback
```

| Provider | Where to register | Notes |
|---|---|---|
| **Google** | Google Cloud Console → APIs & Services → Credentials → OAuth client ID (Web) | Add the callback URL above to "Authorized redirect URIs". |
| **GitHub** | GitHub → Settings → Developer settings → OAuth Apps → New | "Authorization callback URL" = the callback URL above. |
| **Microsoft** | Azure Portal → App registrations → New registration | Add the callback URL as a Web redirect URI; enable in Supabase under the **Azure** provider. |

I already wired all three buttons in the UI (`Continue with Google/GitHub/Microsoft`);
they light up as soon as the provider is enabled here.

---

## 3. Email + password (already works)

- Enabled by default; new sign-ups get a confirmation email (using the Site URL
  from step 1).
- Password reset ("Forgot password?") and the `/reset-password` flow are wired.
- Optional: Supabase → Authentication → Providers → Email lets you turn
  "Confirm email" on/off and customise templates.

---

## What's already done (no action needed)

- `profiles`, `study_sessions`, `quiz_attempts`, `saved_items` tables — **RLS on**,
  owner-only policies (`auth.uid() = id/user_id`).
- A signup trigger auto-creates each user's profile row.
- Trigger functions locked down (no public `EXECUTE`); Supabase security advisor clean.
- Public URL + publishable key set in Vercel (Production/Preview/Development).
- Session cookies are HttpOnly and refreshed on every request by `src/proxy.ts`.
- Unauthenticated users are redirected to `/login`; the app is gated.

> Security note: the publishable key is safe in the browser — all data access is
> enforced by Row-Level Security on the server. Never put the **service_role**
> key in client code or in this repo.
