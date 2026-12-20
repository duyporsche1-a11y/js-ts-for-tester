class PlaywrightTest {
    constructor(page){

        this.page = page;
    }

    clickElement(locator){
        // xử lý click vào element
        sleep(1000); //tạm dừng 1s để chờ element hiển thị
        this.page.click(locator);
    }

    fillInput(locator, text){
        sleep(1000); //tạm dừng 1s để chờ element hiển thị
        this.page.fill(locator, text);
        // ghi logs
        // ghi allure report
    }
    getText(locator){

    }
    acceptAlert(){

    }
}

const playwrightTest = new PlaywrightTest(page);
playwrightTest.clickElement("button login");