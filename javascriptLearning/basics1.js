console.log('Hello World');

let a = 10;
console.log(typeof (a));

let b = 'StringTextHere';
console.log(typeof (b));

var c = false;
c = true;  // re-assigning is allowed with let & var keyword
console.log(typeof (c));
console.log(!c);

let d;
console.log(typeof (d));

// We cannot redeclare variable with let keyword but possible with var 
var c = a + b; //re-declaring
console.log(c);
