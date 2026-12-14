import { test, expect } from '../fixtures/test-fixtures';
import { validUser } from '../test-data/users';


test.describe('LoginFunctionality', ()=>{

test('Enter the Credientials',async ({loginPage}) => {

 await loginPage.openurl();

 await loginPage.EnterCredientials(validUser.email, validUser.password);


 await loginPage.Clicklogin();
 


})
} )