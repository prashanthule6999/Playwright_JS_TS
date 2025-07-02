/*let i = 0;
while (i < 10) {
    i++;
    console.log(i);
}
-----------------------
do {
    i++;
} while (i > 10);
console.log(i);
----------------------
for (let i = 0; i < 10; i++) {
    console.log(i);
}
----------------------
*/

// 1st 3 Multiple of 2 & 5
let m = 0;
for (let i = 1; i <= 10; i++) {
    if (i % 2 == 0 || i % 5 == 0) {
        m++;
        console.log(i);
        if (m == 3)
            break;
    }
}