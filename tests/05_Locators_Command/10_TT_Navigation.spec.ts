import{test, expect } from '@playwright/test';

test('Verify the login page loaded', async({page}) =>{
    const response=await page.goto( 'https://app.thetestingacademy.com/playwright/',
        {
            timeout:4500,
            waitUntil: 'load',
            referer: 'https://google.com'
        }


    )
    console.log(response);
  

});