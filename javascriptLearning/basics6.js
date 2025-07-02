let day = 'tuesday ';
console.log(day[2]);
console.log(day.slice(0, 4));
console.log(day.split("s")[0]);
console.log(day.split("s")[1]);


let day1 = '23';
let day2 = '27';
let diff = day2 - day1;
console.log(diff);

// convert string to number using parseInt
let num1 = '11';
console.log(typeof (num1));
console.log(typeof (parseInt(num1)));

// convert number to string using toString
let num2 = 11;
console.log(typeof (num2));
console.log(typeof (toString(num2)));

// concat string
let firstName = 'Prashant';
let lastName = 'Hule';
console.log(firstName.concat(lastName));
console.log(firstName + " " + lastName);
console.log(firstName.indexOf("a"));


// find occurance of char a in string banana
let fruitsName = ['banana', 'apple', 'orange'];
let count = 0;
let fruitName = fruitsName[0].indexOf('a');
while (fruitName != -1) {
    count++;
    fruitName = fruitsName[0].indexOf('a', fruitName + 1);
}
console.log(count);