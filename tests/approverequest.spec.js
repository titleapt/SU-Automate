const { test } = require("@playwright/test");
const { Login } = require("../pageObject/login");
const { TabApproveRequest } = require("../pageObject/approverequest");
const { TIMEOUT } = require("dns");

const testData = {
    approveReason: "เห็นสมควรให้นักศึกษานลงทะเบียนเรียนวิชินี้ได้",
    ReferenceFaculty: "คณะวิทยาศาสตร์",
    ReferenceNumber: "101222",
    OtherDetail: "อื่นๆ",
    rejectReason: "ขอเอกสารเพิ่มเติม",
    filterRequestForm: "Automate_e-Academic Form", //Automate_e-Academic Form
    filterByStatus: "Wait for approve",
}
test.describe("ผู้ใช้ต้องการใช้งานที่แท็ป Approve Request", async () => {

    test.beforeEach("เข้าสู่ระบบ Admin ", async ({ page }) => {
            const LoginPage = new Login(page);
            await LoginPage.gotoLoginAdminPage();
            await LoginPage.loginWithSSO();
            await LoginPage.loginWithAzure();
    });
    test("กรณี Approve/Reject คำร้องนักศึกษา", async ({ page }) => {
        const approveRequest = new TabApproveRequest(page);

        await test.step("กรณี Approve คำร้องนักศึกษา แบบมีเงื่อนไข Meeting Resolution Approval", async () => {
            await approveRequest.clickEAcademic();
            await approveRequest.clicktabApproveRequest();
            await approveRequest.selectFilterByRequestForm(testData.filterRequestForm);
            await approveRequest.selectFilterByStatus(testData.filterByStatus);
            await approveRequest.clickSeemore();
            await approveRequest.clickButtonApprove();
            await approveRequest.enterFieldReason(testData.approveReason);
            await approveRequest.enterFieldReferenceFaculty(testData.ReferenceFaculty);
            await approveRequest.enterFieldReferenceNumber(testData.ReferenceNumber);
            await approveRequest.enterFieldOtherDetail(testData.OtherDetail);
            await approveRequest.clickButtonClose();
            await approveRequest.clickButtonConfirm();
            await page.waitForTimeout(3000);
        });

        await test.step("กรณี Reject คำร้องนักศึกษา แบบมีเงื่อนไข Meeting Resolution Approval", async () => {
            await approveRequest.clickEAcademic();
            await approveRequest.clicktabApproveRequest();
            await approveRequest.selectFilterByRequestForm(testData.filterRequestForm);
            await approveRequest.selectFilterByStatus(testData.filterByStatus);
            await approveRequest.clickSeemore();
            await approveRequest.clickButtonReject();
            await approveRequest.enterFieldReason(testData.rejectReason);
            await approveRequest.enterFieldReferenceFaculty(testData.ReferenceFaculty);
            await approveRequest.enterFieldReferenceNumber(testData.ReferenceNumber);
            await approveRequest.enterFieldOtherDetail(testData.OtherDetail);
            await approveRequest.clickButtonConfirm();
            await page.waitForTimeout(3000);
        });

        await test.step("กรณี Cancel ไม่ทำ Action อะไรกับคำร้องนั้นต่อ", async () => {
            await approveRequest.clickEAcademic();
            await approveRequest.clicktabApproveRequest();
            await approveRequest.selectFilterByRequestForm(testData.filterRequestForm);
            await approveRequest.selectFilterByStatus(testData.filterByStatus);
            await approveRequest.clickSeemore();
            await approveRequest.clickButtonCancel();
            await page.waitForTimeout(3000);
        });
    });

})