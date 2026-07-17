# Messaging & OTP — the two setup steps GIAx can't do for you

Everything below is **built, tested, and gated** in code. Each feature turns on
the moment its credentials exist — no code change, just config. These two steps
need your own account/dashboard access, which is why they aren't already done.

---

## 1. Phone OTP + SMS/WhatsApp reminders — connect Twilio

**Why this is yours:** creating a Twilio account needs your sign-up and a payment
method. Once it exists, GIAx uses it automatically.

### a. Get the credentials (5 minutes)

1. Sign up at <https://www.twilio.com/try-twilio> (free trial, includes credit).
2. On the Console dashboard, copy your **Account SID** (`AC…`) and **Auth Token**.

### b. Pick a sender

- **WhatsApp — works immediately, no DLT** (recommended to start):
  Console → Messaging → Try it out → **Send a WhatsApp message** → activate the
  **Sandbox**. Note the sandbox number (e.g. `+14155238886`) and, from your own
  phone, send the join code it shows you (e.g. `join <two-words>`).
- **SMS**: buy a number under Phone Numbers. **Indian (+91) SMS additionally
  requires TRAI DLT registration** — a separate, weeks-long process with a
  registered entity. WhatsApp is exempt, which is why it's the easier start.

### c. Set the credentials in BOTH places

The **phone-OTP send** runs in a Supabase Edge Function; the **reminder
dispatcher** runs on Vercel. They're separate runtimes, so the same four values
go in both:

**Supabase** → Edge Functions → **Manage secrets** → add:

```
TWILIO_ACCOUNT_SID   = AC…
TWILIO_AUTH_TOKEN    = …
TWILIO_SMS_FROM      = +1…            (your bought number; leave blank if WhatsApp-only)
TWILIO_WHATSAPP_FROM = +14155238886   (the sandbox number)
```

**Vercel** → project `giax` → Settings → Environment Variables → add the same
four for **Production**, then redeploy.

*(Optional, only for Indian SMS once DLT is approved:)*
`TWILIO_DLT_PE_ID`, `TWILIO_DLT_TEMPLATE_ID` — in both places.

### d. It now works

- Settings → Profile → **Verify your identity** → phone → "Send verification
  code" delivers a real SMS/WhatsApp code.
- Settings → Notifications → the SMS/WhatsApp reminder switches stop being
  greyed out.

No code change. `isTwilioConfigured()` flips to true the moment the vars exist.

---

## 2. Typed 6-digit email codes — one template edit

**Why this is yours:** the email template lives in the Supabase dashboard, which
needs management access GIAx doesn't have.

**What already works without this:** the **"Email me a sign-in link"** button
(Settings → Profile → Verify your identity) — proven end-to-end. Email OTP works
today; it just arrives as a link you click, not a code you type.

**To make it a typed code instead:**

1. Supabase Dashboard → Authentication → **Email Templates** → **Magic Link**.
2. Put `{{ .Token }}` in the message body, e.g.:

   ```
   <h2>Your GIAx code</h2>
   <p>Enter this code to continue. It expires shortly and can be used once.</p>
   <p style="font-size:28px;letter-spacing:6px;font-weight:bold;">{{ .Token }}</p>
   ```

3. Save.
4. Tell me it's done — I'll wire the email code-input box (the phone one already
   exists; the email variant is ~10 minutes) and flip the button from
   "email me a link" to a typed-code flow.

---

## What needs no setup (already live on https://giax.vercel.app)

- Account creation with no email confirmation (straight into the app).
- Google + GitHub sign-in.
- Compromised-password detection (HaveIBeenPwned, k-anonymity).
- Email sign-in link (passwordless).
- Phone-OTP verify logic (only the SMS *send* is gated on step 1).
- Attendance reminders via web push + the scheduler.
- Everything in Settings → Profile, editable.
