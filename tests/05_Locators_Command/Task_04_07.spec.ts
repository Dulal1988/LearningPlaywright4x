import{test, expect} from '@playwright/test';

test('Verify the error message', async({page}) => {
    await page.goto('https://wingify.com/free-trial/');
    let business_email =page.locator("#free-trial-step1-email");
    await business_email.fill("abc@1234");
    let checkBox=page.locator("#free-trial-step1-gdpr-consent-checkboxcu-marketing-consent-checkbox");
    await checkBox.check();

    let checkBox2=page.locator("#free-trial-step1-gdpr-consent-checkboxcu-gdpr-consent-checkbox");
    await checkBox2.check();

    let loginbutton=page.locator("//span[contains(text(),'Create a Free Trial Account')]");
    await loginbutton.click();

   let errorMsg= page.locator("//form[@name='free-trial-step1']//div[contains(@class, 'invalid-reason')]");
    let error=await errorMsg.innerText();
    console.log(error);

   await expect(error).toContain("The email address you entered is incorrect.");

})