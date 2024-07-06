const { test } = require("@playwright/test");
const { Login } = require("../pageObject/login");
const { TabApproveRequest } = require("../pageObject/approverequest");
const { TIMEOUT } = require("dns");

test.describe("ผู้ใช้ต้องการใช้งานที่แท็ป Approve Request", async () => {

    test.beforeEach("เข้าสู่ระบบ Admin ", async ({ page }) => {
            const LoginPage = new Login(page);
            await LoginPage.gotoLoginAdminPage();
            await LoginPage.loginWithSSO();
            await LoginPage.loginWithAzure();
    });
    test("กรณี Approve/Reject คำร้องนักศึกษา", async ({ page }) => {
        const approveRequest = new TabApproveRequest(page);

        await test.step("กรณี Approve คำร้องนักศึกษา", async () => {
            await expect(page.getByTestId('page-title')).toHaveText('Home');
            await page.waitForTimeout(1000);
            await approveRequest.clickEAcademic();
            await approveRequest.clicktabApproveRequest();            

        });
    });
});