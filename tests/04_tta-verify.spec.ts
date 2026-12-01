import {test, expect} from '@playwright/test';

test('verify the testingAcadicy works', async ({page}) => {
    await page.goto("https://sdet.live")

});