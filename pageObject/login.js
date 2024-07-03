const { expect } = require("@playwright/test");
require('dotenv').config();

exports.Login = class Login {
    constructor(page){
        this.page = page;
        this.buttonLoginSSO = page.getByTestId('sso-login-button')
        this.fieldEmail = page.getByPlaceholder('SU IT account (xxxx_x@su.ac.')
        this.buttonNext = page.getByRole('button', { name: 'Next' })
        this.fieldUserName = page.getByPlaceholder('username/ชื่อผู้ใช้งาน')
        this.fieldPassword = page.getByPlaceholder('password/รหัสผ่าน')
        this.buttonLogin = page.getByRole('button', { name: 'เข้าสู่ระบบ/Login' })
        this.buttonConfrimLogin = page.getByRole('button', { name: 'Yes' })

    }

    async gotoLoginAdminPage() {
        await this.page.goto('https://smartplus-dev.su.ac.th/admin/auth');
    }

    async loginWithSSO() {
        await this.buttonLoginSSO.click();
    }

    async loginWithAzure() {

        await this.fieldEmail.fill("_su_smartp-12@su.ac.th");
        
        await Promise.all([
            this.page.waitForNavigation(),
            this.buttonNext.click()
        ]);
        await this.fieldUserName.fill('_su_smartp-12');
        await this.fieldPassword.fill('pinpinpin@Su451');
        
        await Promise.all([
            this.page.waitForNavigation(),
            this.buttonLogin.click(),
            this.buttonConfrimLogin.click()
        ]);
    }

    async checkExpectTx(text) {
        await expect(this.page.getByTestId(id).getByText(text)).toBeVisible();
      }


}

