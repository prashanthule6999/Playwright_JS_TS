const { test, expect } = require('@playwright/test')

test('@Web Client App Playwright Test', async ({ page }) => {

    const app_url = 'https://rahulshettyacademy.com/client';

    //locators
    const email_field = page.locator('#userEmail');
    const password_field = page.locator('#userPassword');
    const login_Btn = page.locator('#login');
    const products_List = page.locator('div.card-body');
    const cart_Btn = page.locator('[routerlink*="cart"]');
    const added_Cart_Items = page.locator('.cart .items');
    const checkout_Btn = page.locator('text=Checkout');
    const checkout_email_confirmation = page.locator('.user__name label');
    const country_dropDown = page.locator('[placeholder*="Country"]');
    const country_dropDown_Option = page.locator('section.ta-results');

    //Data
    const email_id = ('prashant2025@gmail.com');
    const password = 'Prashant@2025';
    const productToBuy = 'ADIDAS ORIGINAL';
    const country = 'India';

    //Page-1
    await page.goto(app_url);
    await email_field.fill(email_id);
    await password_field.fill(password);
    await login_Btn.click();

    //Page-2
    await page.waitForLoadState('networkidle');

    for (let i = 0; i < await products_List.count(); i++) {
        const product = await products_List.nth(i).locator('h5 b').textContent();
        if (product == productToBuy) {
            await products_List.nth(i).locator('button').last().click();
            break;
        }
    }

    await cart_Btn.click();

    //Page-3
    await added_Cart_Items.first().waitFor();
    expect(await added_Cart_Items.locator('h3').isVisible()).toBeTruthy();

    await checkout_Btn.click();

    //Page 4
    await country_dropDown.pressSequentially('Ind', { delay: 100 });
    await country_dropDown_Option.waitFor();
    const country_dropDown_Options = country_dropDown_Option.locator('button');

    for (let i = 0; i < await country_dropDown_Options.count(); i++) {
        const option = await country_dropDown_Options.nth(i).textContent();
        if (option.trim() == country) {
            await country_dropDown_Options.nth(i).click();
            break;
        }
    }

    await expect(checkout_email_confirmation).toHaveText(email_id);
    await page.locator('.action__submit').click();

    await expect(page.locator('.hero-primary')).toHaveText(' Thankyou for the order. ');
    const orderId = await page.locator('.em-spacer-1 .ng-star-inserted').textContent();
    console.log('ORDER ID:' + orderId);

    await page.locator('button[routerlink*="orders"]').click();

    //Page 5
    const orderIdResults = page.locator('tbody tr');

    await orderIdResults.first().waitFor();

    const orderIdCount = await orderIdResults.count();
    for (let i = 0; i < orderIdCount; i++) {
        const fetchedOrderID = await orderIdResults.nth(i).locator('th').textContent();
        if (orderId.includes(fetchedOrderID)) {
            await orderIdResults.nth(i).locator('button').first().click();
            break;
        }
    }

    //Page 6
    await expect(page.locator('p.tagline')).toHaveText('Thank you for Shopping With Us');
    const orderIdDetails = await page.locator('div.col-text').textContent();
    expect(orderId.includes(orderIdDetails)).toBeTruthy();
    //await page.pause();


});

test('@Web Unique GetBy Locator', async ({ page }) => {

    const url = 'https://rahulshettyacademy.com/angularpractice/';
    await page.goto(url);

    //await page.getByRole('checkbox').click();
    //await page.getByText('Check me out if you Love IceCreams!').click();
    await page.getByLabel('Check me out if you Love IceCreams!').check();
    await page.getByLabel('Employed').check();
    await page.getByLabel('Gender').selectOption('Female');
    await page.getByPlaceholder('Password').fill('Pass@12345');
    await page.getByRole('button', { name: 'Submit' }).click();
    const msg = await page.getByText('Success! The Form has been submitted successfully!.').isVisible();
    expect(msg).toBeTruthy();
    await page.getByRole('link', { name: 'Shop' }).click();
    await page.getByText('Shop Name').waitFor();
    await page.locator('app-card').filter({ hasText: 'Nokia Edge' }).getByRole('button', { name: 'Add' }).click();

    //await page.pause();

});

test('Client App Playwright Test using Unique GetBy Locator', async ({ page }) => {

    const app_url = 'https://rahulshettyacademy.com/client';


    //Data
    const email_id = 'prashant2025@gmail.com';
    const password = 'Prashant@2025';
    const productToBuy = 'ADIDAS ORIGINAL';
    const country = 'India';

    //locators
    const email_field = page.getByPlaceholder('email@example.com');
    const password_field = page.getByPlaceholder('enter your passsword');
    const login_Btn = page.getByRole('button', { name: 'Login' });
    const products_List = page.locator('div.card-body');
    const cart_Btn = page.getByRole('list');
    const added_Cart_Items = page.locator('.cart .items');
    const checkout_Btn = page.getByRole('button', { name: 'Checkout' });
    const checkout_email_confirmation = page.getByLabel(email_id);
    const country_dropDown = page.getByPlaceholder('Select Country');
    const country_dropDown_Option = page.locator('section.ta-results');

    //Page-1
    page.goto(app_url);
    await email_field.fill(email_id);
    await password_field.fill(password);
    await login_Btn.click();

    await page.waitForLoadState('networkidle');

    //Page-2
    await products_List.filter({ hasText: productToBuy }).getByRole('button', { name: 'Add To Cart' }).click();
    await cart_Btn.getByRole('button', { name: 'Cart' }).click();

    //Page-3
    await added_Cart_Items.first().waitFor();
    //expect(await added_Cart_Items.getByText(productToBuy).isVisible()).toBeTruthy();
    await expect(added_Cart_Items.getByText(productToBuy)).toBeVisible();
    await checkout_Btn.click();


    //Page 4
    await country_dropDown.pressSequentially('Ind', { delay: 100 });
    await country_dropDown_Option.waitFor();
    await country_dropDown_Option.filter({ hasText: country }).last().click();
    //await expect(checkout_email_confirmation).toHaveText(email_id);
    await page.getByText('Place Order').click();

    await expect(page.getByText('Thankyou for the order.')).toBeVisible();
    const orderId = await page.locator('.em-spacer-1 .ng-star-inserted').textContent();
    console.log('ORDER ID:' + orderId);

    await page.getByRole('button', { name: 'ORDERS' }).click();

    //Page 5
    const orderIdResults = page.locator('tbody tr');
    await orderIdResults.first().waitFor();
    await orderIdResults.filter({ hasText: orderId.split(' ')[2] }).getByRole('button', { name: 'View' }).click();

    //Page 6
    await expect(page.getByText('Thank you for Shopping With Us')).toBeVisible();
    const orderIdDetails = await page.locator('div.col-text').textContent();
    expect(orderId.includes(orderIdDetails)).toBeTruthy();
    //await page.pause();


});

test('Calander Handling Playwright Test', async ({ page }) => {

    const day = '13';
    const month = '7';
    const year = '2027';
    const expectedlist = [month, day, year];

    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/offers');
    await page.locator('div.react-date-picker__inputGroup').click();
    await page.locator('.react-calendar__navigation__label').click();
    await page.locator('.react-calendar__navigation__label').click();
    await page.getByText(year).click();
    await page.locator('.react-calendar__year-view__months__month').nth(Number(month) - 1).click();
    await page.locator('//abbr[text()="' + day + '"]').click();

    const inputs = await page.locator('.react-date-picker__inputGroup input[type="number"]');
    for (let i = 0; i < await inputs.count(); i++) {
        const value = await inputs.nth(i).getAttribute('value');
        expect(value).toEqual(expectedlist[i]);
        console.log(value);
        console.log(expectedlist[i]);
    }

    await page.pause();
});

