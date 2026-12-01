import {chromium} from "playwright";

async function multiUserTest() {
    let browser=await chromium.launch({headless: false});
    let adminContext= await browser.newContext();
    let page=await adminContext.newPage();

    
};
