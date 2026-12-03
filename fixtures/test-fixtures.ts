import { test as base } from '@playwright/test';


import { withActionScreenshots } from '../utils/actionScreenshots';
import { LoginPage } from '../pages/LoginPage';

type Pages = {
  
 loginPage: LoginPage;
};

export const test = base.extend<Pages>({
  
  page: async ({ page }, use) => {
    await use(process.env.ACTION_SCREENSHOTS === 'off' ? page : withActionScreenshots(page));
  },

 loginPage: async ({ page }, use) => {

  await use(new LoginPage(page));
  
 }
});

export { expect } from '@playwright/test';