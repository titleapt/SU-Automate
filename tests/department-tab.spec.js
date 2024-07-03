const { test } = require("@playwright/test");
const { tabDepartmentPage } = require("../pageObject/departmentTab");
//case success
test.describe("ผู้ใช้ต้องการใช้งานที่แท็ป Department", async () => {
    test("admin เพิ่ม reviewer", async ({page}) => {
        await test.step("Login", async () => {

        });
    
        await test.step("กรณีเพิ่ม Reviewer", async () => {
            const department = new tabDepartmentPage(page);

            await department.goToTabDepartment();
            await department.goToListReviewer();
        });
    });
});