const { test } = require("@playwright/test");
const { tabDepartmentPage } = require("../pageObject/departmentTab");
const { Login } = require("../pageObject/login");

test.describe("ผู้ใช้ต้องการใช้งานที่แท็ป Department", async () => {
    test("admin เพิ่ม/ลบ reviewer", async ({page}) => {
        await test.step("ล็อคอิน", async () => {
            const LoginPage = new Login(page);
            await LoginPage.gotoLoginAdminPage();
            await LoginPage.loginWithSSO();
            await LoginPage.loginWithAzure();
        });
 
        await test.step("กรณีเพิ่ม Reviewer", async () => {
            const department = new tabDepartmentPage(page);
            await department.clickDropdownEAcademic();
            await department.goToTabDepartment();
            await department.goToListReviewer();
            await department.clickAddMoreReviewer();
            await department.fillInName();
            await department.clickSave();
        });
        await test.step("กรณีลบ Reviewer", async () => {
            const department = new tabDepartmentPage(page);
            await department.goToListReviewer();
            await page.waitForTimeout(2000);
            await department.clickDeleteReviewer();
            await department.clickSave();
        });

        await test.step("กรณีเพิ่ม Approver", async () => {
            const department = new tabDepartmentPage(page);
            await department.goToListApprover();
            await page.waitForTimeout(2000);
            await department.clickAddMoreApprover();
            await department.fillInName();
            await department.clickSave();
        });
        await test.step("กรณีลบ Approver", async () => {
            const department = new tabDepartmentPage(page);
            await department.goToListApprover();
            await page.waitForTimeout(2000);
            await department.clickDeleteApprove();
            await department.clickSave();
        });
    });
});