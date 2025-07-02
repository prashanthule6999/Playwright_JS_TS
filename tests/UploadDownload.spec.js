const { test, expect } = require('@playwright/test');
const ExcelJS = require('exceljs');

async function writeExcel(searchText, replaceText, changePrice, filePath) {
    const workbook = new ExcelJS.Workbook(); // Creating object of class ExcelJS
    await workbook.xlsx.readFile(filePath);
    const worksheet = workbook.getWorksheet('Sheet1');
    const output = await readExcel(worksheet, searchText);
    const cell = worksheet.getCell(output.row, output.column + changePrice.colChange);
    cell.value = replaceText;
    await workbook.xlsx.writeFile(filePath);
}

async function readExcel(worksheet, searchText) {
    // -1 by default value
    const output = { row: -1, column: -1 };
    worksheet.eachRow((row, rowNumber) => {
        row.eachCell((cell, colNumber) => {
            if (cell.value === searchText) {
                output.row = rowNumber;
                output.column = colNumber;
            }
        })
    })
    return output;
}

test('Upload Download Excel Validation', async ({ page }) => {

    const filePath = 'C:\\Users\\002VMN744\\Documents\\Personal\\Playwright_Automation\\download.xlsx';
    const searchText = 'Apple';
    const replaceText = 2025;
    const changePrice = { rowChange: 0, colChange: 2 }; // we call it as delta

    await page.goto('https://rahulshettyacademy.com/upload-download-test/index.html');
    // const downloadPromise = await page.waitForEvent('download');
    // await page.getByRole('button', { name: 'Download' }).click();
    // await downloadPromise;
    const [download] = await Promise.all([
        page.waitForEvent('download'),
        page.getByRole('button', { name: 'Download' }).click()
    ]);
    await download.saveAs('download.xlsx');
    writeExcel(searchText, replaceText, changePrice, filePath);
    await page.locator('#fileinput').click();
    await page.locator('#fileinput').setInputFiles(filePath);

    const desiredRow = page.getByRole('row').filter({ hasText: searchText });
    await expect(desiredRow.locator('#cell-4-undefined')).toHaveText(replaceText.toString());
});


