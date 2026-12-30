let name = "Bro";
const name2 = "Bro2";
var name3 = "Bro3";


//All variables are function scoped they cant be accesed outside function but the function can access if the variables are delared outside

// var is re declarable and re assignable
//let is re assignable but not redeclarable
//const is neither redeclarable or reassignable


if (name3 === "Bro3") {
  var name3 = "Code"
}


console.log(name); // o/p is code2 because it is only block scoped when a variable is declared inside the block or it's gloal scope
// suppose

if (name === "Bro") {
  let name = "Code"
}

console.log(name);








console.log(name3); // o/p is Code because  var isnt block scoped;
