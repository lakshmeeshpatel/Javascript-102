let name = Object.create(null);
name.userName = "Johnathan"


console.log(name);


let name2 = {
    userName: "Byers",
    age: 21,
    friends: ["Steve", "Nancy", "Mike"] ,
    isStrong: true ,
    ["sym"]: "history" ,
    name3: {
        userName : "Will"
    }
    
}


console.log(name2);

name2.userName = "Johnathan";

console.log(name2);

name2["age"] = "25";


console.log(name2);


let sym = Symbol("121")


console.log(name2);




Object.freeze(name2);


name2.name3.userName = "Hop"

name2.userName = "Wheeler";
console.log(name2);



let obj1 = {
    a: 1,
    b: 2
}

let obj2 = {
    b: 3,
    c: 4
}


let mergedObj = Object.assign( obj1, obj2);

console.log(mergedObj === obj1); // true


let mergedObj2 = Object.assign({}, obj1, obj2);

console.log(mergedObj2 === obj1); // false




console.log(mergedObj2);
console.log(mergedObj);
console.log(obj1);

console.log(Object.keys(mergedObj2).length);
console.log(Object.values(mergedObj2).length);
console.log(Object.keys(mergedObj2));
console.log(mergedObj2.hasOwnProperty("b"));

console.log(mergedObj2.hasOwnProperty("d"));



