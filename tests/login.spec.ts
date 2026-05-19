import { expect, test } from '@playwright/test';
import { regularUser } from '../test-data/user';

test('Verify login with valid credentials', async ({ page }) => {
  test.skip(!!process.env.CI, 'Skip login test on CI env');
  const { email, password, username } = regularUser;
  // 1. Open login page
  await page.goto('/auth/login');

  // 2. Fill in credentials
  await page.getByTestId('email').fill(email);
  await page.getByTestId('password').fill(password);
  await page.getByTestId('login-submit').click();

  // 3. Verify successful login
  await expect(page).toHaveURL('/account');
  await expect(page.getByTestId('page-title')).toHaveText('My account');
  await expect(page.getByTestId('nav-menu')).toHaveText(username);
});
