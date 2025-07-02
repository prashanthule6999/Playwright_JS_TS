const base = require('@playwright/test');

exports.customtest = base.test.extend(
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