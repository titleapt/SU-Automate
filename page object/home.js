const { expect } = require("@playwright/test");

exports.Home = class Home {
    constructor(page){
        this.page = page;
        this.tabHome = page.getByTestId('sider-menu').getByText('Home')
        this.tabNews = page.getByText('News')
        this.tabAllNews =  page.getByRole('tab', { name: 'All news' })
        this.tabMyNews =  page.getByRole('tab', { name: 'My news' })
        this.buttonCreateNews = page.getByTestId('create-news-button')
        this.tabTypeNews = page.getByTestId('type').getByText('News')
        this.tabTypeNotice =  page.locator('label').filter({ hasText: 'Notice' })

    }
    async gotoTabHome() {
        await this.tabHome.click();
        await this.expect(page.getByRole('heading', { name: 'Hello: ทดสอบ1 ลงทะเบียน' }))
    }

    async gotoTabNews() {
        await this.tabNews.click();
        await this.expect(page.getByRole('heading', { name: 'หน้า��ระกา��' }))
    }


    async gotoTabAllNewsInTabNews() {
        await this.tabAllNews.click();
    }

    async gotoTabMyNewsInTabNews() {
        await this.tabMyNews.click();
    }

    async clickButtonCreateNews() {
        await this.buttonCreateNews.click();
    }

    async selectTypeNews() {
        await this.tabTypeNews.click();
    }

    async selectTypeNotice() {
        await this.tabTypeNotice.click();
    }


}

