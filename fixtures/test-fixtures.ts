import { test as base } from '@playwright/test';


import { withActionScreenshots } from '../utils/actionScreenshots';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';
import { TimeEntryPage } from '../pages/TimeEntryPage';

type Pages = {
  
 loginPage: LoginPage;
  homePage: HomePage;
  timeEntryPage:TimeEntryPage
};

export const test = base.extend<Pages>({
  
  page: async ({ page }, use) => {
    await use(process.env.ACTION_SCREENSHOTS === 'off' ? page : withActionScreenshots(page));
  },

 loginPage: async ({ page }, use) => {

  await use(new LoginPage(page));
  
 },


homePage: async ({ page },use) =>{

  await use(new HomePage(page));
},

timeEntryPage: async({page},use) =>{
  await use (new TimeEntryPage(page));
}





});

export { expect } from '@playwright/test';