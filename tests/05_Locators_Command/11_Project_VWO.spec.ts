// Task 1 https://app.wingify.com/#/login enter the username, password,click submit.
// Capture the error message and verify

import{test, expect, Locator} from "@playwright/test";

test('Verify the error message', async({page}) => {
    await page.goto('https://app.wingify.com/#/login');
    let userInput:Locator = page.locator("#login-username");
    await userInput.fill("abc@gmail.com");
   

    let userPassword: Locator=page.locator("#login-password");
    await userPassword.fill("abec@123");

    let singInput: Locator=page.locator("#js-login-btn");
    await singInput.click();

    await page.waitForTimeout(5000);

    let error_Element=  page.locator("#js-notification-box-msg");
    let error_message = await error_Element.innerText();
    console.log(error_message);


    // Assertion --Verify
    
    await expect(error_message).toContain("Your email, password, IP address or location did not match");
    //await page.pause();
});