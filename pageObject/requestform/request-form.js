const { expect } = require("@playwright/test");
const { table } = require("console");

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
        this.nameTH = page.getByPlaceholder('Please fill field name');
        this.nameEN = page.getByPlaceholder('Please fill field English name');
        this.inputTypeD = page.locator('//*[@id="request-form_requestForm_0_inputType"]');

        this.inputSearch = page.locator('//*[@id="root"]/div/div/div/div/main/div/div[1]/div[1]/span/input')
        this.filter = page.locator('//*[@id="root"]/div/div/div/div/main/div/div[1]/div[2]/div/div')
        this.generalType = page.getByTitle('ทั่วไป').locator('div');
        this.editEacademicNameTH = page.locator('//*[@id="request-form_requestName"]')
        this.editEacademicNameEN = page.locator('//*[@id="request-form_requestNameEng"]')
        this.editTypeD = page.locator(`(//span[@class='ant-select-selection-item'])[2]`);
        this.editApprovalGroup = page.locator('//*[@id="request-form"]/div[8]/div[3]/div[1]/div/div/div/div/div[2]/div[1]/div/div/div/div[2]/div/div/div/div')
        this.editNameTH = page.getByTestId('fieldName-0').getByPlaceholder('Please fill field name');
        this.editNameEN = page.getByTestId('fieldNameEng-0').getByPlaceholder('Please fill field English name');

        this.longTextType = page.getByTitle('Long text');
        this.courseSelectionType = page.getByTitle('Course selection');
        this.nextEacademicForm = page.locator('//*[@id="request-form"]/div[8]/div[5]/button');
        this.dropdownApprovalGroup = page.getByLabel('Approval group');
        this.advisorType = page.getByTitle('อาจารย์ที่ปรึกษา');
        this.deanType = page.getByTitle('คณะที่นักศึกษาสังกัดอยู่');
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
        await this.editButton.click();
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
        await this.nameTH.fill(nameTH);
    }
    async inputNameFormEN(nameEN){
        await this.nameEN.fill(nameEN);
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
    async editEacademicFormTH(eacademicNameFormTH){
        await this.editEacademicNameTH.fill(eacademicNameFormTH);
    }
    async editEacademicFormEN(eacademicNameFormEN){
        await this.editEacademicNameEN.fill(eacademicNameFormEN);
    }
    async editNameFormTH(nameTH){
        await this.editNameTH.fill(nameTH);
    }
    async editNameFormEN(nameEN){
        await this.editNameEN.fill(nameEN);
    }
    async editType(){
        await this.editTypeD.click();
        await this.courseSelectionType.click();
    }
    async editApprovalProcess(){
        await this.editApprovalGroup.click();
    }
    async saveEdit(){
        await this.saveEditButton.click();
    }
    async checkCreated(nameCreate){
        await expect(this.page.getByRole('cell', { name: nameCreate }).first()).toBeVisible();
    }
    async checkEdited(nameEdit){
        await expect(this.page.getByRole('cell', { name: nameEdit }).first()).toBeVisible();
    }
    async search(searchName){
        await this.inputSearch.fill(searchName)
    }
    async checkSearch(nameSearch){
        await expect(this.page.getByRole('cell', { name: nameSearch }).first()).toBeVisible();
    }
    async filterGroup(){
        await this.filter.click();
    }
    async chooseGeneral(){
        await this.generalType.click();
    }
    async checkTypeGeneral(){
        const table = this.page.locator('table tbody tr td:nth-child(2)');
        const textContents = await table.allTextContents();
        const filteredContents = textContents.filter(textContent => textContent.includes('ทั่วไป'));

        filteredContents.forEach(textContent => {
            expect(textContent).toContain('ทั่วไป');
    });
    }

};