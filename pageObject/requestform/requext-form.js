const { expect } = require("@playwright/test");

exports.RequestForm = class RequestForm {
  constructor(page) {
    this.page = page;
    this.createEButton = page.locator('//*[@id="root"]/div/div/div/div/header/div[2]/button');
    this.eacademicNameTH = page.getByPlaceholder('Please fill e-academic form name');
    this.eacademicNameEN = page.getByPlaceholder('Please fill e-academic form in english');
    this.requestFormGroup = page.locator('//*[@id="request-form_group"]');
    this.generalGroup = page.getByTitle('ทั่วไป');
    this.descriptionTH = page.getByPlaceholder('Please fill description');
    this.descriptionEN = page.getByPlaceholder('Please fill English');
    this.inputNameTH = page.getByPlaceholder('Please fill field name');
    this.inputNameEN = page.getByPlaceholder('Please fill field English name');
    this.inputType = page.locator('//*[@id="request-form_requestForm_0_inputType"]');
    this.longTextType = page.getByTitle('Long text');
    this.nextEacademicForm = page.locator('//*[@id="request-form"]/div[8]/div[5]/button');
    this.dropdownApprovalGroup = page.getByLabel('Approval group');
    this.advisorType = page.getByTitle('อาจารย์ที่ปรึกษา');
    this.nextApproveProcess = page.locator('//*[@id="request-form"]/div[8]/div[5]/button[2]');
    this.createButton = page.locator('//*[@id="root"]/div/div/div/div/header/div[2]/div/div[4]/button');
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
        await this.descriptionTH.fill(detailEN);
    }
    async inputNameFormTH(nameTH){
        await this.inputNameTH.fill(nameTH);
    }
    async inputNameFormEN(nameEN){
        await this.inputNameEN(nameEN);
    }
    async inputType(){
        await this.inputType.click();
    }
    async longTextType(){
        await this.longTextType.click();
    }
    async nextEacademicForm(){
        await this.nextEacademicForm.click();
    }
    async dropdownApprovalGroup(){
        await this.dropdownApprovalGroup.click();
    }
    async advisorType(){
        await this.advisorType.click();
    }
    async nextApproveProcess(){
        await this.nextApproveProcess.click();
    }
    async createButton(){
        await this.createButton.click();
    }
};