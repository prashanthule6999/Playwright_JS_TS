/*scope of variable
Before es6 Engine : var (var works at 2 level : global & function level)
After es6 Engine : 
let - (let works at 2 level : global & block level & re-assigment works)
const - (const works at 2 level : global & block level but re-assigment does'nt works)

*/

let greet = 'Morning';
greet = 'Night';

if (1 == 1) { //block level
    let greet = 'Afternoon';
}

function abc() { //function level
    let greet = 'Night';
}

console.log(greet);