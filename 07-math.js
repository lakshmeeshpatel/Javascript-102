let num = 100;
num = String(num);

console.log(num.length);


let num2 = 523.654
let num3 = 412.032
let num4 = 789.321
let num5 = 123456789



console.log(Math.ceil(num2));
console.log(Math.floor(num2));
console.log(num2.toPrecision(2));
console.log(num2.toFixed(2));
console.log(num5.toLocaleString('en-In'))
console.log(num5.toLocaleString())


console.log(Math.round(num2));
console.log(Math.sign(num2));
console.log(Math.abs(num2));
console.log(Math.max(num2, num4, num5));
console.log(Math.min(num2, num4, num5));
console.log(Math.sqrt( num5));
console.log(Math.pow(5, 2));
console.log(Math.sign(num2));
console.log(Math.cos(num2));
console.log(Math.tan(num2));




//Random num gen

let min = 50
let max = 100
let randomNum = Math.floor(Math.random() * (max - min + 1) + min)


console.log(randomNum);








