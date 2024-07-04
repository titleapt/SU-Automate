const { expect } = require('@playwright/test');
const { chromium } = require('@playwright/test');

exports.LoginPageSU = class LoginPageSU {
    constructor(page) {
        this.page = page;
        this.tabeAcademic = page.getByRole('menuitem', { name: 'solution e-Academic' });
        this.tabApproveRequest = page.getByRole('menuitem', { name: 'Approve Request' });

        this.seemore = page.locator('tr:nth-child(6) > td:nth-child(10)');
        this.searchStudentName = page.getByTestId('request-search-input');
        this.filterByRequestForm = page.getByTestId('request-request-form-select').locator('div');
        this.filterByfaculty = page.getByTestId('request-faculty-select').locator('div');
        this.filterByRequestDate = page.locator('.ant-picker-input');
        this.filterByStatus = page.getByTestId('request-status-select').locator('div');

        this.buttonApprove = page.getByTestId('page-action').getByTestId('request-approve-button');
        this.buttonReject = page.getByRole('button', { name: 'Reject' });
        this.buttonPreview = getByTestId('page-content').getByTestId('request-approve-button');
        this.buttonDownload = page.getByTestId('request-approve-button');
        this.buttonClose = page.getByLabel('Close', { exact: true });
        this.buttonCancel = page.getByRole('button', { name: 'Cancel' });
        this.sendMessegeToStudent = page.getByRole('button', { name: 'Cancel' });
        this.buttonOkey = page.getByRole('button', { name: 'OK' });
        this.fieldReason = page.getByLabel('Reason');
        this.buttonConfirm = page.getByRole('button', { name: 'Confirm' });

    }

    async tabeAcademic() {
        await this.tabeAcademic.click();
    }
    
    async tabApproveRequest() {
        await this.tabApproveRequest.click();
    }

    async seemore() {
        await this.seemore.click();
    }

    async searchStudentName() {
        await this.searchStudentName.click();
    }

    async filterByRequestForm() {
        await this.filterByRequestForm.click();
    }

    async filterByfaculty() {
        await this.filterByfaculty.click();
    }

    async filterByRequestDate() {
        await this.filterByRequestDate.click();
    }

    async filterByStatus() {
        await this.filterByStatus.click();
    }

    async buttonApprove() {
        await this.buttonApprove.click();
    }

    async buttonReject() {
        await this.buttonReject.click();
    }

    async buttonPreview() {
        await this.buttonPreview.click();
    }

    async buttonDownload() {
        await this.buttonDownload.click();
    }

    async buttonClose() {
        await this.buttonClose.click();
    }

    async buttonCancel() {
        await this.buttonCancel.click();
    }

    async sendMessegeToStudent() {
        await this.sendMessegeToStudent.click();
    }

    async buttonOkey() {
        await this.buttonOkey.click();
    }

    async fieldReason() {   //กรอกข้อมูล
        await this.fieldReason.click();
    }

    async buttonConfirm() {
        await this.buttonConfirm.click();
    }
}
