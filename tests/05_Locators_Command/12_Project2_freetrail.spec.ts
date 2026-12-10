import{test, expect} from "@playwright/test";

test('Verify the error message in the wingify free train', async({page}) =>{
    await page.goto('https://wingify.com/free-trial/',{
        referer: "https://google.com",
        waitUntil: "load"
    });
    let inputBox=page.locator('//input[@id="free-trial-step1-email"]');
    await inputBox.fill('abc');
    let checkBox1 =page.locator('//input[@id="free-trial-step1-gdpr-consent-checkboxcu-marketing-consent-checkbox"]');
    await checkBox1.click();
    let checkBox2 =page.locator('//input[@id="free-trial-step1-gdpr-consent-checkboxcu-gdpr-consent-checkbox"]');
    await checkBox2.click();
    let submit=page.locator('//input[@data-qa="free-trial-step1-gdpr-consent-checkboxgdpr-consent-checkbox"]');
    await submit.click();

    let errorMsg= page.locator("//form[@name='free-trial-step1']//div[contains(@class, 'invalid-reason')]").first();
   let erro_text_msg= await errorMsg.textContent();
    console.log(erro_text_msg);
    await expect(erro_text_msg).toContain("The email address you entered is incorrect.");
    //await page.pause();


});