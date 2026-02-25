const { test, expect } = require('@playwright/test');
const { only } = require('node:test');


test.skip('Login önce yanlış sonra doğru', async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

    const userName = page.locator("#username");
    const password = page.locator("[type='password']");
    const signIn = page.locator("#signInBtn");
    const errorMessage = page.locator("[style*='block']");

    // ❌ YANLIŞ LOGIN
    await userName.fill("rahulshettyacademyerror");
    await password.fill("WRONG_PASSWORD");
    await signIn.click();

    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toContainText("Incorrect");

    // ✅ DOĞRU LOGIN
    await userName.fill("");
    await password.fill("");

    await userName.fill("rahulshettyacademy");
    await password.fill("Learning@830$3mK2");
    await signIn.click();

    console.log(await page.locator(".card-body a").first().textContent());
    console.log(await page.locator(".card-body a").nth(1).textContent());


});



test('UI Test', async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

    const userName = page.locator("#username");
    const signIn = page.locator("#signInBtn");
    const dropdown = page.locator("select.form-control");
    await dropdown.selectOption("consult");
    await page.locator(".radiotextsty").last().click();

    await page.locator(".modal-content");
    await page.locator("#okayBtn").click();
    await page.pause();
});

test('Child Window / New Tab / Popup yönetimi', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    const userName = page.locator("#username");
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const documentLink = page.locator(".blinkingText");

    const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        documentLink.click(),

    ]);
    const text = await newPage.locator(".red").textContent();
    const arrayText = text.split("@");
    const email = arrayText[1].split(" ")[0];
    //console.log(domain)

    await page.locator("#username").fill(email);
    console.log(await page.locator("#username").inputValue());



});

test('Child Window / New Tab', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    const userName = page.locator("#username");
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const documentLink = page.locator(".blinkingText");

    const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        documentLink.click(),

    ]);
    const text = await newPage.locator(".im-para").nth(2).textContent();
    const arrayText = text.split("validate");
    const arrayText2 = arrayText[1].split("you")[1];
    console.log(arrayText2);


});
test('N11 İletişim', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    const userName = page.locator("#firstName");
    await page.goto("https://www.n11.com/genel/iletisim-61307");


});

test('Child Window / N11', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    const pageUrl = await page.goto("https://www.n11.com/");
    const pageOpen = page.locator('[data-id="1d5d7aff-8ee1-4a98-9022-f0e29a5e471c"]').click();

    const uyeOl = page.locator('a[href="/uye-ol"]');
    await uyeOl.click();
    const aydınlatmaMetni = page.locator('#dengage_push-refuse-button');
    await aydınlatmaMetni.click();
    const textArrow = page.locator('.n11-button');
    await textArrow.click();
    await page.pause();


});
