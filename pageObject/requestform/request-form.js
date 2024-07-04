const { expect } = require("@playwright/test");

exports.RequestForm = class RequestForm {
    constructor(page) {
        this.page = page;
        this.waitSuDev = page.waitForURL('https://smartplus-dev.su.ac.th/admin/home')
        this.checkSuDev = expect(page).toHaveURL('https://smartplus-dev.su.ac.th/admin/home');
        this.e_academic_menu = page.getByRole('menuitem', { name: 'solution e-Academic' }).click();
        this.e_academic_form = page.getByTestId('sider-menu').getByText('e-Academic Form').click();
        this.createEButton = page.locator('//*[@id="root"]/div/div/div/div/header/div[2]/button');
        this.eacademicNameTH = page.getByPlaceholder('Please fill e-academic form name');
        this.eacademicNameEN = page.getByPlaceholder('Please fill e-academic form in english');
        this.requestFormGroup = page.locator('//*[@id="request-form_group"]');
        this.generalGroup = page.getByTitle('ทั่วไป');
        this.descriptionTH = page.locator('//*[@id="request-form_requestDescription"]');
        this.descriptionEN = page.locator('//*[@id="request-form_requestDescriptionEng"]');
        this.inputNameTH = page.getByPlaceholder('Please fill field name');
        this.inputNameEN = page.getByPlaceholder('Please fill field English name');
        this.inputTypeD = page.locator('//*[@id="request-form_requestForm_0_inputType"]');
        this.longTextType = page.getByTitle('Long text');
        this.nextEacademicForm = page.locator('//*[@id="request-form"]/div[8]/div[5]/button');
        this.dropdownApprovalGroup = page.getByLabel('Approval group');
        this.advisorType = page.getByTitle('อาจารย์ที่ปรึกษา');
        this.nextApproveProcess = page.locator('//*[@id="request-form"]/div[8]/div[5]/button[2]');
        this.createButton = page.locator('//*[@id="root"]/div/div/div/div/header/div[2]/div/div[4]/button');
    }
    async waitUrl(){
        await this.waitSuDev();
    }
    async checkUrl(){
        await this.checkSuDev();
    }
    async tabEacademic(){
        await this.e_academic_menu();
        await this.e_academic_form();
    }

    async createEacademic(){
        await this.createEButton.click();
    }
    async inputEacademicTH(inputEacademicNameTH){
        await this.eacademicNameTH.fill(inputEacademicNameTH);
    }
    async inputEacademicEN(inputEacademicNameEN){
        await this.eacademicNameEN.fill(inputEacademicNameEN);
    }
    async dropdownGroup(){
        await this.requestFormGroup.click();
        await this.generalGroup.click();
    }
    async inputDescriptionTH(detailTH){
        await this.descriptionTH.fill(detailTH);
    }
    async inputDescriptionEN(detailEN){
        await this.descriptionEN.fill(detailEN);
    }
    async inputNameFormTH(nameTH){
        await this.inputNameTH.fill(nameTH);
    }
    async inputNameFormEN(nameEN){
        await this.inputNameEN.fill(nameEN);
    }
    async inputType(){
        await this.inputTypeD.click();
        await this.longTextType.click();
    }
    async nextEacademic(){
        await this.nextEacademicForm.click();
    }
    async dropdownApproval(){
        await this.dropdownApprovalGroup.click();
        await this.advisorType.click();
    }
    async nextApprove(){
        await this.nextApproveProcess.click();
    }
    async createForm(){
        await this.createButton.click();
    }
};