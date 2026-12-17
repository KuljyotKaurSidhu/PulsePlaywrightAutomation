import { Locator,expect } from "@playwright/test";
import { BasePage } from "./BasePage";

export class HomePage extends BasePage{

readonly Timeentries=this.page.locator("(//div[@class='flex items-center gap-3 whitespace-nowrap min-w-0'])[2]");

readonly NextArrow=this.page.locator("//button [@title='Next week']");




async ClickTimeEntries(){

    await this.Timeentries.click();
      await this.page.waitForTimeout(1000);

}
}
