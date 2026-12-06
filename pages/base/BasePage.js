class BasePage {
    constructor(page){
        this.page = page;
    }

    async navigate(path = '/'){
        await this.page.goto(path);
    }

    async getCurrentURL(){
        return this.page.url();
    }

    async getPageTitle(){
        return this.page.title();
    }

    async waitForPageLoad(){
        await this.page.waitForLoadState('domcontentloaded');
    }

    async takeScreenshot(name){
        await this.page.screenshot({
            path: `test-result/${name}.png`,
            fullPage: true,
        });
    }
}

module.exports = BasePage;