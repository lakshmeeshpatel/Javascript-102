function happyBirthday(name, age) {
    console.log(`Happy Birthday ${name} , you are ${age} years old`);
}


happyBirthday("John", 30);
happyBirthday("Jane", 25);
happyBirthday("Bob", 35);
happyBirthday("Bob", 35);
happyBirthday("Bob", 35);


let birthdayWish = happyBirthday("Alice", 28);
console.log(birthdayWish)
console.log(happyBirthday("Alice", 28));

function happyBirthday2(name, age) {
    return `Happy Birthday ${name} , you are ${age} years old`;
}

console.log(happyBirthday2("Ranjan", 30));

let birthdayWish2 = happyBirthday2("Banjan", 33);

console.log(birthdayWish2);





function happyAnniversary(name="Anonymous", years=25) {
return `Happy Anniversary ${name} , you have been married for ${years} years`;



}






console.log(happyAnniversary("John", 10));
console.log(happyAnniversary());
console.log(happyAnniversary("Jane"));
console.log(happyAnniversary(undefined, 15));

const wishes = happyAnniversary("John", 10);
console.log(wishes);


const happyAnniversary2 = (name="Anonymous", years=25) => {
    return `Happy Anniversary ${name} , you have been married for ${years} years`;
}












