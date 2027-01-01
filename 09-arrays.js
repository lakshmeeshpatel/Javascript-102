const firstArray = [1, 2, 3, 4, 5, 6];
const secondArray = ["a", "b", "c", "d", "e", "f"];

firstArray[2] = 30;
console.log("After changing index 2:", firstArray);

firstArray.push(7);
console.log("After push:", firstArray);

firstArray.pop();
console.log("After pop:", firstArray);

firstArray.shift();
console.log("After shift:", firstArray);

firstArray.unshift(0);
console.log("After unshift:", firstArray);

const slicedArray = firstArray.slice(1, 4);
console.log("After slice (original array):", firstArray);
console.log("Result of slice:", slicedArray);

firstArray.splice(1, 2, 10, 11);
console.log("After splice:", firstArray);

// A shallow copy makes a new outer array, but nested arrays are still shared.
const originalNestedArray = [1, [2, 3]];
const shallowCopy = [...originalNestedArray];

shallowCopy[0] = 99; // Changes only the shallow copy's outer element.
shallowCopy[1][0] = 88; // Changes the shared nested array in both arrays.

console.log("Original after shallow copy changes:", originalNestedArray);
console.log("Shallow copy:", shallowCopy);

// For this array of numbers and nested arrays, structuredClone makes an
// independent deep copy, including the nested array.
const deepCopy = structuredClone(originalNestedArray);
deepCopy[0] = 77;
deepCopy[1][0] = 66;

console.log("Original after deep copy changes:", originalNestedArray);
console.log("Deep copy:", deepCopy);

// The spread operator (...) expands an array's elements into a new array.
const spreadCopy = [...secondArray];
console.log("Spread copy:", spreadCopy);

// Spread can combine elements from multiple arrays.
const combinedArray = [...firstArray, ...secondArray];
console.log("Combined array:", combinedArray);

// Spread can pass each array element as a separate function argument.
const numbersToAdd = [4, 5, 6];
console.log("Largest number:", Math.max(...numbersToAdd));

const concatenatedArray = firstArray.concat(secondArray);
console.log("Arrays combined with concat:", concatenatedArray);

// push() adds each supplied value as a separate top-level element.
const pushTargetArray = [1, 2, 3];
const valuesToPush = [4, 5, 6];

const newLength = pushTargetArray.push(4, 5, 6);
console.log("Return value from push:", newLength);
console.log("Array after push:", pushTargetArray);
console.log("Element at index 3:", pushTargetArray[3]);
console.log("Element at index 5:", pushTargetArray[5]);

let array1 = ["Elephant", "Bison"]
let array2 = ["Rhino", "Hippo"]
array1.push(array2);
console.log(array1);

let array3 = ["Elephant", "Bison"]
let array4 = ["Rhino", "Hippo"]
console.log(array3.push(array4));


console.log(Array.isArray(array3));

let array5 ="Johnathan"
console.log(Array.from(array5));



console.log(Array.of(array3, array4, array5));



let array7 = [1, 2,[3, 4]];
console.log(array7[2][1]);


let array8 = [1, 2, [3, 4]];
let array9 = [...array8];
console.log(array9);
array9[1] = 77;

console.log(array9);
console.log(array8);

array9[2][1] = 88;

console.log(array9);
console.log(array8);


let array10 = [1, 2, [3, 4]];
let array11 = structuredClone(array10);
console.log(array11);


array11[2][1] = 99;
console.log(array10);
console.log(array11);


//let array = [1 , 2 , 3 , [ 4 , 5 ] , 6 ,7  , [ 8 , 9, [10, 11] ] ,10 ]


let array77 = array.flat(1);

console.log(array77);



let array111 = [1];

console.log(Array.isArray(array111));


let string3 = "Buffalo"; 


console.log(Array.from(string3));

console.log(Array.of(string3));


console.log(Array.of(string3 , 100 , "10000" , [20000]));






console.log();
console.table(["Hello World", "Hi", 1]);
let array = ["Hello World", "Hi", [1,5 ,[6 ,7]], 2];
console.table(array);
console.log(array[2][2][1]);
console.log(array[3]);



let a = 10;
let b = 20; 
let xb  = "Shoes";



console.table([a, b, xb]);

console.table({ a, b, xb });

