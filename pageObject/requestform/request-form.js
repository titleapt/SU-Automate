const { expect } = require("@playwright/test");

exports.RequestForm = class RequestForm {
    constructor(page) {
        this.page = page;
        this.e_academic_menu = page.getByRole('menuitem', { name: 'solution e-Academic' });
        this.e_academic_form = page.getByTestId('sider-menu').getByText('e-Academic Form');
        this.createEButton = page.locator('//*[@id="root"]/div/div/div/div/header/div[2]/button');
        this.kebabButton = page.locator('//*[@id="root"]/div/div/div/div/main/div/div[2]/div/div/div/div/div/table/tbody/tr[2]/td[6]/button');
        this.editButton = page.locator(`//div[contains(@class,'ant-dropdown css-zf2vch')]//ul[1]`);
        this.eacademicNameTH = page.getByPlaceholder('Please fill e-academic form name');
        this.eacademicNameEN = page.getByPlaceholder('Please fill e-academic form in english');
        this.requestFormGroup = page.locator('//*[@id="request-form_group"]');
        this.generalGroup = page.getByTitle('ทั่วไป');
        this.descriptionTH = page.locator('//*[@id="request-form_requestDescription"]');
        this.descriptionEN = page.locator('//*[@id="request-form_requestDescriptionEng"]');
        this.NameTH = page.getByPlaceholder('Please fill field name');
        this.NameEN = page.getByPlaceholder('Please fill field English name');
        this.inputTypeD = page.locator('//*[@id="request-form_requestForm_0_inputType"]');
        this.longTextType = page.getByTitle('Long text');
        this.courseSelectionType = page.getByTitle('Course selection');
        this.nextEacademicForm = page.locator('//*[@id="request-form"]/div[8]/div[5]/button');
        this.dropdownApprovalGroup = page.getByLabel('Approval group');
        this.advisorType = page.getByTitle('อาจารย์ที่ปรึกษา');
        this.deanType = page.getByTitle('คณบดี');
        this.addApproval = page.locator('//*[@id="request-form"]/div[8]/div[3]/div[2]/button');
        this.nextApproveProcess = page.locator('//*[@id="request-form"]/div[8]/div[5]/button[2]');
        this.checkboxSci = page.locator('//*[@id="request-form_target_facultyIds"]/div/div[7]/label/span[1]/input');
        this.createButton = page.locator('//*[@id="root"]/div/div/div/div/header/div[2]/div/div[4]/button');
        this.saveEditButton = page.locator('//*[@id="root"]/div/div/div/div/header/div[2]/div/div[4]/button');
    }
    async waitUrl(suDev){
        await this.page.waitForURL(suDev);
        await expect(this.page).toHaveURL(suDev);
    }

    async tabEacademic(){
        await this.e_academic_menu.click();
        await this.e_academic_form.click();
    }

    async createEacademic(){
        await this.createEButton.click();
    }
    async pressKebabButton(){
        await this.kebabButton.click();
    }
    async pressEditButton(){
        await this.saveEditButton.click();
    }
    async inputEacademicFormTH(inputEacademicNameTH){
        await this.eacademicNameTH.fill(inputEacademicNameTH);
    }
    async inputEacademicFormEN(inputEacademicNameEN){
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
        await this.NameTH.fill(nameTH);
    }
    async inputNameFormEN(nameEN){
        await this.NameEN.fill(nameEN);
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
    }
    async chooseAdvisor(){
        await this.advisorType.click();
    }
    async chooseDean(){
        await this.dropdownApprovalGroup.click();
        await this.deanType.click();
    }
    async nextApprove(){
        await this.nextApproveProcess.click();
    }
    async chooseSci(){
        await this.checkboxSci.click();
    }
    async createForm(){
        await this.createButton.click();
    }
    async editEacademicFormTH(editEacademicNameTH){
        await this.eacademicNameTH.fill(editEacademicNameTH);
    }
    async editEacademicFormEN(editEacademicNameEN){
        await this.eacademicNameEN.fill(editEacademicNameEN);
    }
    async editNameFormTH(nameTH){
        await this.NameTH.fill(nameTH);
    }
    async editNameFormEN(nameEN){
        await this.NameEN.fill(nameEN);
    }
    async editType(){
        await this.inputTypeD.click();
        await this.courseSelectionType.click();
    }
    async addApprovalProcess(){
        await this.addApproval().click();
    }
    async saveEdit(){
        await this.saveEditButton().click();
    }
};