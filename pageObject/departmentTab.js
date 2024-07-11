const { expect } = require("@playwright/test");
const { chromium } = require("@playwright/test");

exports.tabDepartmentPage = class tabDepartmentPage {
  constructor(page) {
    this.page = page;
    this.tabEAcademic = page.getByText('e-Academic');  
    this.tabDepartment = page.getByText('Departments'); 
    this.buttonReviewer = page.getByTestId('seemore-request-faculty-reviewer-config-7'); // reviewer คณะวิทยาศาสตร์
    this.fieldInputName = page.locator('#request-faculty-approval-config_0_approvals_1'); 
    this.buttonDeleteReviewer = page.getByRole('button', { name: 'minus Delete reviewer' }).nth(1); 
    this.buttonAddReviewer = page.locator(`//span[text()='Add reviewer']`);   
    
    this.buttonApprover = page.getByTestId('seemore-request-faculty-approval-config-7'); // approver คณะวิทยาศาสตร์
    this.buttonDeleteApprover = page.getByRole('button', { name: 'minus Delete approver' }).nth(1);
    this.buttonAddApprover = page.locator("//span[text()='Add approver']");

    this.buttonCancel = page.getByTestId('cancel-request-form-button');
    this.buttonSave = page.getByTestId('save-request-form-button');
  }
  
  async clickDropdownEAcademic(){
    await this.tabEAcademic.click();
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
  async clickAddMoreReviewer(){
    await this.buttonAddReviewer.click();
  }
  async clickDeleteReviewer(){
    await this.buttonDeleteReviewer.click();
  }
  async goToListApprover(){
    await this.buttonApprover.click();
  }
  async clickAddMoreApprover(){
    await this.buttonAddApprover.click();
  }
  async clickDeleteApprove(){
    await this.buttonDeleteApprover.click();
  }
}
