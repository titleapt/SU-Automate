const { expect } = require('@playwright/test');
const { chromium } = require('@playwright/test');
const { text } = require('stream/consumers');

exports.TabApproveRequest = class TabApproveRequest {
    constructor(page) {
        this.page = page;
        this.tabEAcademic = page.locator(`//span[text()='e-Academic']`);
        this.tabApproveRequest = page.getByRole('menuitem', { name: 'Approve Request' });

        this.seemore = page.locator('tr:nth-child(2) > td:nth-child(10)');
        this.searchStudentName = page.getByTestId('request-search-input');
        this.filterByRequestForm = page.getByTestId('request-request-form-select').locator('div');
        this.filterByfaculty = page.getByTestId('request-faculty-select').locator('div');
        this.filterByRequestDate = page.locator('.ant-picker-input');
        this.filterByStatus = page.getByTestId('request-status-select').locator('div');
        this.test = page.locator(`//div[@class='ant-select-item-option-content']`);

        this.buttonApprove = page.getByTestId('page-action').getByTestId('request-approve-button');
        this.buttonReject = page.getByRole('button', { name: 'Reject' });
        //this.buttonPreview = getByTestId('page-content').getByTestId('request-approve-button');
        this.buttonDownload = page.getByTestId('request-approve-button');
        this.buttonClose = page.getByLabel('Close', { exact: true });
        this.buttonCancel = page.getByRole('button', { name: 'Cancel' });   //
        this.sendMessegeToStudent = page.getByRole('button', { name: 'Cancel' });   //
        this.buttonOkey = page.getByRole('button', { name: 'OK' });
        this.fieldReason = page.getByLabel('Reason');
        this.fieldReferenceFaculty = page.getByLabel('Reference Faculty');
        this.fieldReferenceNumber = page.getByLabel('Reference Number');
        this.fieldOtherDetail = page.getByLabel('Other Detail'); //fieldOtherDetail
        this.buttonConfirm = page.getByRole('button', { name: 'Confirm' });

    }

    async clickEAcademic(){
        await this.tabEAcademic.click();
      }
    
    async clicktabApproveRequest() {
        await this.tabApproveRequest.click();
    }

    async clickSeemore() {
        await this.seemore.click();
    }

    async clickSearchStudentName() {
        await this.searchStudentName.click();
    }

    async selectFilterByRequestForm(filterRequestForm) {
        await this.filterByRequestForm.click();
        await this.page.getByTitle(filterRequestForm).locator('div').click();
    }

    async selectFilterByfaculty() {
        await this.filterByfaculty.click();
    }

    async selectFilterByRequestDate() {
        await this.filterByRequestDate.click();
    }

    async selectFilterByStatus(filterByStatus) {
        await this.filterByStatus.click();
        await this.page.getByTitle(filterByStatus).locator('div').click();
    }

    async clickButtonApprove() {
        await this.buttonApprove.click();
    }

    async clickButtonReject() {
        await this.buttonReject.click();
    }

     async clickButtonPreview() {
         await this.buttonPreview.click();
     }

    async clickButtonDownload() {
        await this.buttonDownload.click();
    }

    async clickButtonClose() {
        await this.buttonClose.click();
    }

    async clickButtonCancel() {
        await this.buttonCancel.click();
    }

    async clickSendMessegeToStudent() {
        await this.sendMessegeToStudent.click();
    }

    async clickButtonOkey() {
        await this.buttonOkey.click();
    }

    async enterFieldReason(text) {
        await this.fieldReason.fill(text);
    }
    async enterFieldReferenceFaculty(text) {   //กรอกข้อมูล
        await this.fieldReferenceFaculty.fill(text);
    }
    async enterFieldReferenceNumber(text) {   //กรอกข้อมูล
        await this.fieldReferenceNumber.fill(text);
    }
    async enterFieldOtherDetail(text) {   //กรอกข้อมูล
        await this.fieldOtherDetail.fill(text);
    }

    async clickButtonConfirm() {
        await this.buttonConfirm.click();
    }
}
