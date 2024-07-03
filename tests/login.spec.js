const { test } = require("@playwright/test");
const { Login } = require("../pageObject/login");
test.describe("ผู้ใช้ต้องการใช้งานที่แท็ปแอดมิน", async () => {
    test("ผู้ใช้ต้องการใช้งานที่แท็ปแอดมิน", async ({page}) => {
      // await console.log("Run Admin-OA1-failedCase +1")
      
      await test.step("Role OA ล็อคอินเข้าหน้าเว็ป", async () => {
        const LoginPage = new Login(page);
        await LoginPage.gotoLoginAdminPage();
        await LoginPage.loginWithSSO();
        await LoginPage.loginWithAzure();
      });
    })
  
  });