/*Create an array called expenses that contains at least 5 different expense amounts.
Calculate the total expenses by summing all the elements of the array.
Find the highest and lowest individual expenses within the array.*/

// Solution
let expenses = [3, 2, 1, 4, 5];
console.log(expenses.reduce((sum, expenses) => sum + expenses, 0));
console.log(expenses.sort((a, b) => a - b));


/*
Create an array named studentNames with the names of your students.
Add a new student name to the beginning of the array.
Remove the last student name from the array.
Alphabetize the student names within the array.
*/

//Solution
let studentNames = ['prashant', 'roshan', 'rohan'];
studentNames.unshift('raju');
console.log(studentNames);
studentNames.pop();
console.log(studentNames.map(studentNames => studentNames.toUpperCase()));


/*
Apply transformations and calculations to array elements, and filter elements based on a condition
You have an array called productPrices with various product prices.
Apply a 10% discount to all prices using the map method and store the results in a new array called discountedPrices.
Use the filter method to create a new array called affordableProducts containing only products priced below $50
Calculate the total cost of all items in the affordableProducts array using the reduce method.
*/

let productPrices = [33, 232, 4424, 555, 12, 3];
let discountedPrices = productPrices.map(productPrices => productPrices * 0.1);
let affordableProducts = discountedPrices.filter(discountedPrices => discountedPrices < 50);
console.log(affordableProducts.reduce((sum, affordableProducts) => sum + affordableProducts, 0));