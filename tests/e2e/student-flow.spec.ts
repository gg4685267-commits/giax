import { test, expect } from '@playwright/test';

test.describe('Student OS Offline Resiliency & Flows', () => {
  
  test('Resume Builder loads and handles ATS analysis', async ({ page }) => {
    await page.goto('/resume');
    await expect(page.locator('h1')).toContainText('AI Resume Builder');
    
    // Check initial state
    const analyzeBtn = page.locator('button', { hasText: 'Analyze ATS Match' });
    await expect(analyzeBtn).toBeDisabled();

    // Fill in textareas
    await page.locator('textarea[placeholder*="Paste your markdown"]').fill('My resume content');
    await page.locator('textarea[placeholder*="Paste the job description"]').fill('Software Engineer Job');

    // Button should be enabled
    await expect(analyzeBtn).toBeEnabled();
  });

  test('Job Tracker loads and shows kanban board', async ({ page }) => {
    await page.goto('/jobs');
    await expect(page.locator('h1')).toContainText('Job Tracker');
    
    // Check if initial columns are present
    await expect(page.locator('text=DRAFT')).toBeVisible();
    await expect(page.locator('text=INTERVIEW')).toBeVisible();
    await expect(page.locator('text=OFFER')).toBeVisible();
  });

  test('Mock Interview handles offline degradation gracefully', async ({ page, context }) => {
    await page.goto('/interview');
    await expect(page.locator('h1')).toContainText('AI Mock Interview');

    // Simulate offline
    await context.setOffline(true);
    
    // Check for offline alert
    await expect(page.locator('text=You are offline')).toBeVisible();
    
    // Restore online
    await context.setOffline(false);
  });
});
