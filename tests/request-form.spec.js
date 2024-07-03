const { test,expect } = require('@playwright/test');
const { chromium } = require('@playwright/test');
const { RequestForm } = require('../pageObject/requestform/requext-form');

const testData = {
    eacademicNameTH: "ชื่อคำร้อง",
    eacademicNameEN: "RequestformName",
    descriptionTH: "thai",
    descriptionEN: "eng",
    inputNameFormTH: "ชื่ออาจารย์",
    inputNameFormEN: "teacherName",
};

test('create request form e-academic', async ({ page }) => {
    const requestForm = new RequestForm(page)
    await page.goto('https://smartplus-dev.su.ac.th/admin/auth',{ timeout: 60000 });
    await page.getByTestId('sso-login-button').click();
    await page.getByPlaceholder('SU IT account (xxxx_x@su.ac.').fill('_su_smartp-12@su.ac.th');
    await page.locator('//*[@id="idSIButton9"]').click();
    await page.locator('//*[@id="inputusername"]').fill('_su_smartp-12');
    await page.locator('//*[@id="inputPassword"]').fill('pinpinpin@Su451');
    // await page.locator('/html/body/main/div/div[2]/div[2]/div/form/div/div[12]/div[2]/button').click();
    await page.getByRole('button', { name: 'เข้าสู่ระบบ/Login' }).click();
    await page.locator('//*[@id="idSIButton9"]').click();
    // await page.locator('//*[@id="idBtn_Back"]').click();
    await page.waitForURL('https://smartplus-dev.su.ac.th/admin/home')
    await expect(page).toHaveURL('https://smartplus-dev.su.ac.th/admin/home');
    await page.getByRole('menuitem', { name: 'solution e-Academic' }).click();
    await page.getByTestId('sider-menu').getByText('e-Academic Form').click();
    await requestForm.createEacademic();
    await requestForm.inputEacademicTH(testData.eacademicNameTH);
    await requestForm.inputEacademicEN(testData.eacademicNameEN);
    await requestForm.dropdownGroup();
    await requestForm.inputDescriptionTH(testData.descriptionTH);
    await requestForm.inputDescriptionEN(testData.descriptionEN);
    await requestForm.inputNameFormTH(testData.inputNameFormTH);
    await requestForm.inputNameFormEN(testData.inputNameFormEN);
    await requestForm.inputType.click();
    await requestForm.longTextType();
    await requestForm.nextEacademicForm();
    await requestForm.dropdownApprovalGroup();
    await requestForm.advisorType();
    await requestForm.nextApproveProcess();
    await requestForm.createButton.click();
});