let object = {
    username: "John",
    userage: 30,
    usercity: "New York",
}


Object.freeze(object); // - prevents modification of the object



object.username = "Jane"; // - this will not change the username property



const {
    username: name, userage: age, usercity: city } = object;




unfrozenObject = {...object}; // - creates a new object that is not frozen    




unfrozenObject.username = "Jane"; // - this will change the username property of the new object
unfrozenObject.userage = 35; // - this will change the userage property of the new object
unfrozenObject.usercity = "Los Angeles"; // - this will change the usercity property of the new object


console.log(unfrozenObject); // - prints the new object with updated properties




function addCart(value1 , value2, ...price) {
    return price
}



console.log(addCart(100)); // - returns 100
console.log(addCart(100, 200 )); // - returns 100
console.log(addCart(100, 200, 300, 400)); // - returns 100, 200, 300


function arrayGet(getArray) {
    return getArray[1]
}




console.log(arrayGet([10, 20, 30])); // - returns 20


function getObjectValue(getObject) {
    return `${getObject.username} is ${getObject.userage} years old and lives in ${getObject.usercity}.`
}



object = {
    username: "Alice",
    userage: 25,
    usercity: "Los Angeles",
}



console.log(getObjectValue(object));



function print(...args) {
    return args
}


let array = [1, 2, 3, 4, 5];


console.log(print(array)); // - prints 1, 2, 3, 4, 5

console.log(print(1,2, 3, 4, 5)); // - prints 1, 2, 3, 4, 5
