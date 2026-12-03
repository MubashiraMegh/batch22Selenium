import { Builder, Browser, By } from 'selenium-webdriver';

// (async function helloSelenium() {
//   let driver = await new Builder().forBrowser(Browser.CHROME).build();

//   await driver.get('https://selenium.dev');

//   await driver.quit();
// })();


class Base {
    constructor() {
        this.driver = new Builder().forBrowser(Browser.CHROME).build();

        // locator
        this.registerLink = By.xpath("//a[@class='ico-register' and text()='Register']")
    }





    async browserOpen() {
        await this.driver.get("https://demowebshop.tricentis.com/");
        this.driver.findElement(this.registerLink).click();
    }


    async browserClose() {
        await this.driver.quit();
    }
}

const result = new Base();
await result.browserOpen();
//await result.browserClose();

