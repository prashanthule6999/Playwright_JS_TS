let myName = "Prashant";
myName = "Roshan";
console.log(myName);
let age1: number = 30;
console.log(age1);
let numArr: number[] = [1, 2, 3, 4, 5];
console.log(numArr);
let para: any = "Test 123 456";
para = 9;
para = [1, 2, 3, 4, 5, 6];
console.log(para);
let isActive: boolean = false;
console.log(isActive);

function add(a: number, b: number): number {
    return a + b;
}

console.log(add(3, 4));

let myDetails: { name: string, age: number, location: string } = { name: 'Prashant', age: 30, location: "delhi" };
myDetails.location = "Vashi";
console.log(myDetails);