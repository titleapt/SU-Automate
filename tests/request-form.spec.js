const { test,expect } = require('@playwright/test');
const { chromium } = require('@playwright/test');
const { RequestForm } = require('../pageObject/requestform/request-form');
const { Login } = require('../pageObject/login') ;

const testData = {
    suDev: 'https://smartplus-dev.su.ac.th/admin/home',
    eacademicNameTH: "ชื่อคำร้อง",
    eacademicNameEN: "RequestformName",
    descriptionTH: "thai",
    descriptionEN: "eng",
    nameTH: "ชื่ออาจารย์",
    nameEN: "teacherName",
    editEacademicNameTH: "แก้ไขชื่อคำร้องภาษาไทย",
    editEacademicNameEN: "แก้ไขชื่อคำร้องภาษาอังกฤษ",
    editnameTH: "ชื่อ",
    editnameEN: "Name",
};

test.describe("ตรวจสอบการทำงานของ Tab E-academic Form", async () => {
    test('workflow tab request form e-academic', async ({ page }) => {
        const requestForm = new RequestForm(page)
        const login = new Login(page)

        await test.step("Login SU Smart Plus", async () => {
            await login.gotoLoginAdminPage();
            await login.loginWithSSO();
            await login.loginWithAzure();
        })
        await test.step("Check URL SU Smart Plus", async () => {
            await requestForm.waitUrl(testData.suDev);
        })
        await test.step("press tab e-academic form", async () => {
            await requestForm.tabEacademic();
        })
        await test.step("filter e-academic form", async () => {
            await requestForm.filterGroup();
            await requestForm.chooseGeneral();
            await requestForm.checkTypeGeneral();
        })
        await test.step("create e-academic form", async () => {
            await requestForm.createEacademic();
            await requestForm.inputEacademicFormTH(testData.eacademicNameTH);
            await requestForm.inputEacademicFormEN(testData.eacademicNameEN);
            await requestForm.dropdownGroup();
            await requestForm.inputDescriptionTH(testData.descriptionTH);
            await requestForm.inputDescriptionEN(testData.descriptionEN);
            await requestForm.inputNameFormTH(testData.nameTH);
            await requestForm.inputNameFormEN(testData.nameEN);
            await requestForm.inputType();
            await requestForm.nextEacademic();
            await requestForm.dropdownApproval();
            await requestForm.chooseAdvisor();
            await requestForm.nextApprove();
            await requestForm.chooseSci();
            await requestForm.createForm();
            await requestForm.checkCreated(testData.eacademicNameEN)
        })
        await test.step("edit e-academic form", async () => {
            await requestForm.pressKebabButton();
            await requestForm.pressEditButton();
            await requestForm.editEacademicFormTH(testData.editEacademicNameTH);
            await requestForm.editEacademicFormEN(testData.editEacademicNameEN);
            await requestForm.editNameFormTH(testData.editnameTH);
            await requestForm.editNameFormEN(testData.editnameEN);
            await requestForm.editType();
            await requestForm.nextEacademic();
            await requestForm.editApprovalProcess();
            await requestForm.chooseDean();
            await requestForm.nextApprove();
            await requestForm.saveEdit();
            await requestForm.checkEdited(testData.editEacademicNameEN)            
        })
        await test.step("search e-academic form", async () => {
            await requestForm.search(testData.editEacademicNameEN)
            await requestForm.checkSearch(testData.editEacademicNameEN)
        })
    });
});
