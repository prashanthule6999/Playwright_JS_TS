// normal writing style for function in JS
function add(a, b) {
    return a + b;
}
console.log(add(3, 4));

// anon function - 1
let anonAddition1 = function (a, b) {
    return a + b;
}
console.log(anonAddition1(1, 2));

// anon function - 2
let anonAddition2 = (a, b) => a + b;
console.log(anonAddition2(1, 2));