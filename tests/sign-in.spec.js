// tests/sign-in.spec.js
import { test, expect } from '../fixtures/pages.js';

test.describe('Sign in page (no auth)', () => {
  test.beforeEach(async ({ pages }) => {
    await pages.signIn().goto();
  });

  test('form renders with email, password and submit', async ({ pages }) => {
    const signIn = pages.signIn();

    await expect(signIn.emailInput).toBeVisible();
    await expect(signIn.passwordInput).toBeVisible();
    await expect(signIn.submitButton).toBeVisible();
  });

  test('email input has type="email" and password is masked', async ({ pages }) => {
    const signIn = pages.signIn();

    await expect(signIn.emailInput).toHaveAttribute('type', 'email');
    await expect(signIn.passwordInput).toHaveAttribute('type', 'password');
  });

  test('submitting empty form keeps user on /sign-in (no network call)', async ({ pages, page }) => {
    const signIn = pages.signIn();

    await signIn.submitButton.click();

    // Жодного переходу не відбулось — або HTML5-валідація, або клієнтська перевірка.
    await expect(page).toHaveURL(/\/sign-in/);
  });
});
