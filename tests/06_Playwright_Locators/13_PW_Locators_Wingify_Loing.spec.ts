import{test, expect} from "@playwright/test";

test("Verify the error message in the wingify loing", async({page}) => {
        await page.goto('https://app.wingify.com/#/login');
        let username=page.getByRole('textbox', { name: 'Email address' });
        await username.fill("admin@vwo.com");

        let password=page.getByRole('textbox', { name: 'Password' });
        await password.fill("123");

        let signIn=page.getByRole('button', { name: 'Sign in', exact: true });
        await signIn.click();

        //await page.pause();


});