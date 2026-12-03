import { test } from '../fixtures/test-fixtures';
import { LoginPage } from '../pages/LoginPage';
import { validUser } from '../test-data/users';



test.describe('LoginFunctionality', ()=>{

test('Enter the Credientials',async ({loginPage}) => {



  loginPage.EnterCredientials(validUser.email, validUser.password);




})
} )