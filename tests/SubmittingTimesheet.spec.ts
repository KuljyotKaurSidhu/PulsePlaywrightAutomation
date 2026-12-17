import { test, expect } from '../fixtures/test-fixtures';
import { HomePage } from '../pages/HomePage';
import { TimeEntryPage } from '../pages/TimeEntryPage';
import { validUser } from '../test-data/users';


test.describe('LoginFunctionality', ()=>{

test('Enter the Credientials',async ({loginPage, homePage,timeEntryPage}) => {

 await loginPage.openurl();

 await loginPage.EnterCredientials(validUser.email, validUser.password);


 await loginPage.Clicklogin();

 await homePage.ClickTimeEntries();
 await timeEntryPage.HandlePopup();

   // Find empty grid and add record
    await timeEntryPage.FindEmptyTimeEntryGrid();
    await timeEntryPage.AddClientProjectManager();
    await timeEntryPage.FillWeeklyHours();
   await timeEntryPage.ClickSubmit();


})
} )