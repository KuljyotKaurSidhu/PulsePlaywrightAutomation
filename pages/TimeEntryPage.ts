import { Locator,expect } from "@playwright/test";
import { BasePage } from "./BasePage";


export  class TimeEntryPage extends BasePage{

  
    readonly NextArrow=this.page.locator("//button [@title='Next week']");
   readonly EmptyGrid= this.page.locator("//td [contains(text(),'No records added yet. Select a client, project')]");

readonly ClientDropdown=this.page.locator("//button[@aria-label='Client']");
readonly SelectClient=this.page.locator("(//ul[@role='listbox']//li)[2]");
readonly ProjectDropdown=this.page.locator("//button[@aria-label='Project']");
readonly SelectProject=this.page.locator("//ul[@role='listbox']//li[2]");
readonly ManagerDropdown=this.page.locator("//button[@aria-label='Manager']");
readonly SelectManager=this.page.locator("//ul[@role='listbox']//li[2]");
readonly AddRecord=this.page.locator("//button[text()='+ Add Record']")
readonly HoursInputs = this.page.locator("//input[@maxlength='2']");
readonly SubmitButton = this.page.locator("(//button[@data-testid='submit-btn-row'])[1]");
readonly ClosePopup =this.page.locator("//button[text()='Close']");

async HandlePopup() {

    if (await this.ClosePopup.isVisible()) {

        console.log("Popup is visible. Closing the popup.");

        await this.ClosePopup.click();

        console.log("Popup closed successfully. Proceeding with time entry.");

    } else {

        console.log("Popup is not visible. Proceeding with the empty time entry.");

    }
}


// Check Empty Grid and Navigate to Next Week

    async FindEmptyTimeEntryGrid() {

        const maxWeeks = 52;

        for (let week = 0; week < maxWeeks; week++) {

            // Check whether the empty grid is visible
            if (await this.EmptyGrid.isVisible()) {

                console.log("Empty Time Entry Grid found!");

                // Proceed with adding record
                await this.AddClientProjectManager();

                return;
            }

            console.log(`Grid is not empty. Moving to next week: ${week + 1}`);

            // Navigate to next week
            await this.NextArrow.click();

            // Wait for grid to update
            await this.page.waitForTimeout(2000);

        }

        throw new Error(
            "No empty Time Entry Grid found within 52 weeks."
        );
    }


    // Add Client, Project, Manager and Record

    async AddClientProjectManager() {

        // Select Client
        await this.ClientDropdown.click();
        await this.SelectClient.click();

        // Select Project
        await this.ProjectDropdown.click();
        await this.SelectProject.click();

        // Select Manager
        await this.ManagerDropdown.click();
        await this.SelectManager.click();

        // Add Record
        await this.AddRecord.click();

        console.log("Client, Project, Manager selected and record added successfully.");
    }


     async FillWeeklyHours() {

        const totalDays = 6;

        for (let i = 1; i < totalDays; i++) {

            await this.HoursInputs.nth(i).fill("8");

            console.log(
                `Day ${i + 1}: ${await this.HoursInputs.nth(i).inputValue()} hours entered`
            );
        }
}
    async ClickSubmit() 
    {
        await this.SubmitButton.click();
        await this.page.waitForTimeout(2000);
        }

}

