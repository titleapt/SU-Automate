const { expect } = require('@playwright/test');
const { chromium } = require('@playwright/test');

exports.TabApproveRequest = class TabApproveRequest {
    constructor(page) {
        this.page = page;
        this.tabEAcademic = page.locator(`//span[text()='e-Academic']`);
        this.tabApproveRequest = page.getByRole('menuitem', { name: 'Approve Request' });

        this.seemore = page.locator('tr:nth-child(6) > td:nth-child(10)');
        this.searchStudentName = page.getByTestId('request-search-input');
        this.filterByRequestForm = page.getByTestId('request-request-form-select').locator('div');
        this.filterByfaculty = page.getByTestId('request-faculty-select').locator('div');
        this.filterByRequestDate = page.locator('.ant-picker-input');
        this.filterByStatus = page.getByTestId('request-status-select').locator('div');

        this.buttonApprove = page.getByTestId('page-action').getByTestId('request-approve-button');
        this.buttonReject = page.getByRole('button', { name: 'Reject' });
        //this.buttonPreview = getByTestId('page-content').getByTestId('request-approve-button');
        this.buttonDownload = page.getByTestId('request-approve-button');
        this.buttonClose = page.getByLabel('Close', { exact: true });
        this.buttonCancel = page.getByRole('button', { name: 'Cancel' });
        this.sendMessegeToStudent = page.getByRole('button', { name: 'Cancel' });
        this.buttonOkey = page.getByRole('button', { name: 'OK' });
        this.fieldReason = page.getByLabel('Reason');
        this.buttonConfirm = page.getByRole('button', { name: 'Confirm' });

    }

    async clickEAcademic(){
        await this.tabEAcademic.click();
      }
    
    async clicktabApproveRequest() {
        await this.tabApproveRequest.click();
    }

    async clickseemore() {
        await this.seemore.click();
    }

    async clicksearchStudentName() {
        await this.searchStudentName.click();
    }

    async selectfilterByRequestForm() {
        await this.filterByRequestForm.click();
    }

    async selectfilterByfaculty() {
        await this.filterByfaculty.click();
    }

    async selectfilterByRequestDate() {
        await this.filterByRequestDate.click();
    }

    async selectfilterByStatus() {
        await this.filterByStatus.click();
    }

    async clickbuttonApprove() {
        await this.buttonApprove.click();
    }

    async clickbuttonReject() {
        await this.buttonReject.click();
    }

     async clickbuttonPreview() {
         await this.buttonPreview.click();
     }

    async clickbuttonDownload() {
        await this.buttonDownload.click();
    }

    async clickbuttonClose() {
        await this.buttonClose.click();
    }

    async clickbuttonCancel() {
        await this.buttonCancel.click();
    }

    async clicksendMessegeToStudent() {
        await this.sendMessegeToStudent.click();
    }

    async clickbuttonOkey() {
        await this.buttonOkey.click();
    }

    async enterfieldReason() {   //กรอกข้อมูล
        await this.fieldReason.click();
    }

    async clickbuttonConfirm() {
        await this.buttonConfirm.click();
    }
}
