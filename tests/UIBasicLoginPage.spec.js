const { test, expect } = require('@playwright/test');


test.only('Login IN', async ({ page }) => {

    const email = "tunahanavrasya@hotmail.com"
    const productName = "iphone 13 pro";
    const products = page.locator(".card-body");

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

    await page.locator("#userEmail").fill(email);
    await page.locator("[type='password']").fill("Tunahan.53");
    await page.locator("#login").click();

    // Ürünler yüklenene kadar bekle
    await page.locator(".card-body b").first().waitFor();

    const count = await products.count();

    for (let i = 0; i < count; i++) {
        const title = await products.nth(i).locator("b").textContent();

        if (title === productName) {
            await products.nth(i)
                .locator("button:has-text('Add To Cart')")
                .click();
            break;
        }
    }

    await page.locator("[routerlink*='cart']").click();
    await page.locator("div li").first().waitFor();
    const bool = await page.locator("h3:has-text('iphone 13 pro')").isVisible();
    expect(bool).toBeTruthy();
    await page.locator("text=Checkout").click();

    // entering card information
    const cvvCode = await page
        .locator('div.field.small', { hasText: 'CVV Code' })
        .locator('input')
        .fill('denemeeeee');

    const nameOnCard = await page
        .locator('div.field', { hasText: 'Name on Card' })
        .locator('input')
        .fill('45435353453453545');
    const couponKey = await page
        .locator('div.field.small', { hasText: 'Apply Coupon' })
        .locator('input')
        .fill('TunahanKutlu');

    await page.locator("[placeholder*='Country']").pressSequentially('tur', { delay: 100 });
    const dropdown = page.locator(".ta-results");
    await dropdown.waitFor();
    const optionCount = await dropdown.locator("button").count();
    for (let i = 0; i < optionCount; i++) {
        const text = await dropdown.locator("button").nth(i).textContent();
        if (text === " Turkey") {
            await dropdown.locator("button").nth(i).click();
            break;
        }
    }
    expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
    await page.locator(".btnn").click();
    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    console.log(orderId);

    const ordersPage = await page.locator("[routerlink*='/dashboard/myorders']").first().click();
    await page.locator("tbody").waitFor();
    const rows = await page.locator("tbody tr");
    for (let i = 0; i < await rows.count(); i++) {

        const rowOrderId = await rows.nth(i).locator("th").textContent();
        if (orderId.includes(rowOrderId)) {
            await rows.nth(i).locator("button").first().click();
            break;
        }
    }
    const orderIdDetails = await page.locator(".col-text").textContent();
    expect(orderId.includes(orderIdDetails)).toBeTruthy();
});


