const { test,expect } = require('@playwright/test');
const { chromium } = require('@playwright/test');
const { RequestForm } = require('../pageObject/requestform/request-form');
const { Login } = require('../pageObject/login') ;

const testData = {
    eacademicNameTH: "ชื่อคำร้อง",
    eacademicNameEN: "RequestformName",
    descriptionTH: "thai",
    descriptionEN: "eng",
    nameTH: "ชื่ออาจารย์",
    nameEN: "teacherName",
};

test.describe("ตรวจสอบการทำงานของ Tab E-academic Form", async () => {
    test('create request form e-academic', async ({ page }) => {
        const requestForm = new RequestForm(page)
        const login = new Login(page)

        await test.step("Login SU Smart Plus", async () => {
            await login.gotoLoginAdminPage();
            await login.loginWithSSO();
            await login.loginWithAzure();
        })
        await test.step("Check URL SU Smart Plus", async () => {
            await requestForm.waitUrl();
            await requestForm.checkUrl();
        })
        await test.step("create e-academic form", async () => {
            await requestForm.createEacademic();
            await requestForm.inputEacademicTH(testData.eacademicNameTH);
            await requestForm.inputEacademicEN(testData.eacademicNameEN);
            await requestForm.dropdownGroup();
            await requestForm.inputDescriptionTH(testData.descriptionTH);
            await requestForm.inputDescriptionEN(testData.descriptionEN);
            await requestForm.inputNameFormTH(testData.nameTH);
            await requestForm.inputNameFormEN(testData.nameEN);
            await requestForm.inputType();
            await requestForm.nextEacademic();
            await requestForm.dropdownApproval();
            await requestForm.nextApprove();
            await page.locator('//*[@id="request-form_target_facultyIds"]/div/div[7]/label/span[1]/input').click();
            await requestForm.createForm();
        })
    
    });
});
