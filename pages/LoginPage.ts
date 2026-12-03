import { Locator,expect } from "@playwright/test";
import { BasePage } from "./BasePage";

export class LoginPage extends BasePage{

   Username=this.page.getByRole('textbox',{name: 'email'});

   Password =this.page.getByLabel('Password');



   //Actions
  async openurl(){

    await this.navigate('/login');

    }
   
   async EnterCredientials(email: string, Password: string){

    await this.Username.fill(email)
    await this.Password.fill(Password)

    }
     
   



}
