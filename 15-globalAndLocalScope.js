/*
var a = 5;

if (true) {
    var a = 10;
    let b = 20;
    const c = 30;
}


console.log(a); // - prints 10
console.log(b); // - ReferenceError: b is not defined
console.log(c); // - ReferenceError: c is not defined
*/

let y = 5;
var z = 15;

if (true) {
     let y = 10;
   var  z = 20;
    console.log(y);
    console.log(z);
}

console.log(y); // - prints 5
console.log(z); // - prints 15

