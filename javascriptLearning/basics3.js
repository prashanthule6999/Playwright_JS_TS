// way - 1
/*let marks = Array(6);
marks = new Array(1, 2, 3, 4, 5, 6);
console.log(marks);
*/

// way - 2
let marks = [1, 2, 3, 4, 5, 6, 7];
console.log(marks.slice(2, 4)); // print specific element from main array
console.log(marks[3]);
marks[3] = 44;
console.log(marks);
console.log(marks.length);  // get length of array
marks.push(8); // add element at the end
console.log(marks);
marks.pop(); // remove element from the end
console.log(marks);
marks.unshift(0);  // add element at start
console.log(marks);
console.log(marks.at(4)); // return value at specific index
console.log(marks.indexOf(44)); // return index of specific value
console.log(marks.includes(123)); // check if element is present or not and returns result in boolean value
console.log(marks);

// Example - 1 Iterating through array using for loop
let sum = 0;
for (let i = 0; i < marks.length; i++) {
    sum = sum + marks[i];
    //console.log(marks[i]);    
}
console.log(sum);


// Alternative of for loop for sum
console.log(marks.reduce((sum, marks) => sum + marks, 0));

// Example - 2 Iterating through array using for loop
let scores = [12, 13, 14, 16];
let evenScores = [];
for (let i = 0; i < scores.length; i++) {
    if (scores[i] % 2 == 0) {
        evenScores.push(scores[i]);
    }
}

console.log(evenScores);
console.log(scores.filter(scores => scores % 2 == 0));


// Example - 3 Iterating through array using for loop
numbers = [1, 2, 3];
newNumber = [];
for (let i = 0; i < numbers.length; i++) {
    newNumber.push(numbers[i] * 3);
}
console.log(newNumber);
console.log(numbers.map(numbers => numbers * 3));

// Create an array with 
// even number of scores & 
// mulitply each value with 3 &
// then sum the array using chaining all 3 MRF (map, reduce, filter)
let scores1 = [12, 13, 14, 16];
console.log(scores1.filter(scores => scores % 2 == 0).map(scores => scores * 3).reduce((sum, scores) => sum + scores, 0));

// Sorting elements in array
let fruits = ['mango', 'banana', 'cherry', 'orange', 'apple'];
console.log(fruits.sort());
console.log(fruits.reverse());

let years = [12, 3, 19, 16, 14];
console.log(years.sort()); // sort method only works for string and not for number sorting
console.log(years.sort((a, b) => a - b)); // use this to sort number in JS
console.log(years.reverse((a, b) => b - a)); 