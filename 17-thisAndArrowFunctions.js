let wishes = () => {
    console.log("Happy Birthday");
}


wishes();




object = {
    userName: "John",
    userAge: 30,
    userCity: "New York",
    userCountry: "USA",
    wish1 : function    () {
        console.log(`Happy Birthday ${this.userName} from ${this.userCity}, ${this.userCountry}`);
        console.log(this);
    } 
}







object.wish1() // - prints "Happy Birthday Cena from New York, USA" because regular functions have their own 'this' context and refer to the object they are called on.


object.userName = "Cena"; // - updates the userName property of the object
object.wish1() // - prints "Happy Birthday Cena from New York, USA" because regular functions have their own 'this' context and refer to the object they are called on.


console.log(object);
console.log(this); // - prints the global object (window in browsers, global in Node.js) because arrow functions do not have their own 'this' context and refer to the enclosing lexical scope.



let userName = (user) => (user);

console.log(userName("John")); // - prints "John" because arrow functions do not have their own 'this' context and refer to the enclosing lexical scope.



let username = () => ({
     userName : "John"
    
})


console.log(username()); // - prints { userName: 'John' } because arrow functions do not have their own 'this' context and refer to the enclosing lexical scope.
