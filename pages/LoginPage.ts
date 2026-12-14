import { Locator,expect } from "@playwright/test";
import { BasePage } from "./BasePage";

export class LoginPage extends BasePage{

    readonly Username=this.page.locator("//input[@name='email']");

   readonly Password =this.page.getByRole('textbox',{name:'password'});
   login= this.page.getByRole('button',{name:'Login'});




   //Actions
  async openurl(){

    await this.navigate('/login');

    }
   
   async EnterCredientials(email: string, Password: string){

    await this.Username.fill(email) ;
    await this.page.waitForTimeout(4000);
    await this.Password.fill(Password);
    await this.page.waitForTimeout(4000);

    

  

    }
     
   async Clicklogin(){
    await this.login.click();
 await this.page.waitForTimeout(5000);
   }



}
