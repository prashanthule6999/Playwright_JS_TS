import { test as baseTest } from '@playwright/test';

interface TestDataForOrder {
    app_url: string;
    email_id: string;
    password: string;
    productToBuy: string;
    country: string;
}

export const customTest = baseTest.extend<{ testDataForOrder: TestDataForOrder }>(
    {
        testDataForOrder: {
            app_url: "https://rahulshettyacademy.com/client",
            email_id: "prashant2025@gmail.com",
            password: "Prashant@2025",
            productToBuy: "ADIDAS ORIGINAL",
            country: "India"
        }
    }
) 