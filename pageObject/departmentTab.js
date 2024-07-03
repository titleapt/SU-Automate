const { expect } = require("@playwright/test");
const { chromium } = require("@playwright/test");

exports.tabDepartmentPage = class tabDepartmentPage {
  constructor(page) {
    this.page = page;
    this.tabDepartment = page.locator("//span[text()='Departments']");
    this.buttonReviewer = page.locator("//span[text()='Reviewer']");
    this.fieldInputName = page.locator("id=request-faculty-approval-config_0_approvals_0");
    this.buttonDeleteReviewer = page.locator("//span[text()='Delete reviewer']"); // `//*[@id="request-faculty-approval-config"]/div[2]/div/div/div/div/button/span[2]`
    this.buttonAddReviewer = page.locator("//span[text()='Add reviewer']");       // `//*[@id="request-faculty-approval-config"]/div[2]/div/div/div/div/button/span[2]`
    
    this.buttonApprover = page.locator("//span[text()='Approver']");
    this.buttonDeleteApprover = page.locator("//span[text()='Delete approver']");
    this.buttonAddApprover = page.locator("//span[text()='Add approver']");

    this.buttonCancel = page.locator("//span[text()='Cancel']")
    this.buttonSave = page.locator("//span[text()='Save']")
  }

  async goToTabDepartment(){
    await this.tabDepartment.click();
  }
  async goToListReviewer(){
    await this.buttonReviewer.click();
  }
  async fillInName(){
    await this.fieldInputName.fill(`นาย`);
    await this.page.locator("//div[text()='นาย พิรวิทย์ เชื้อวงษ์บุญ']").click();
  }
  async clickSave(){
    await this.buttonSave.click();
  }
  async clickCancel(){
    await this.buttonCancel.click();
  }
  async pressAddMoreReviewer(){
    await this.buttonAddReviewer.click();
  }
  async clickDeleteReviewer(){
    await this.buttonDeleteReviewer.click();
  }
  async goToListApprover(){
    await this.buttonApprover.click();
  }
  async pressAddMoreApprover(){
    await this.buttonAddApprover.click();
  }
  async clickDeleteApprove(){
    await this.buttonDeleteApprover.click();
  }
}
