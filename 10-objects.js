let avenger = {
    name: "Ironman",
    age: 50,
    height: 6.2,
    friends: ["Rhodey" ,"Nat", "Happy"] ,
    isActive : true
}




console.log(avenger);

console.log(avenger.age);
console.log(avenger.friends[2]);
console.log(avenger.friends.slice(0, avenger.friends.length - 1));
avenger.friends[2] = "Wanda";
console.log(avenger);
avenger.friends.splice(2, 0, "Bruce", "Tony");
console.log(avenger);
avenger.age = 110;
console.log(avenger);
delete avenger.isActive;
console.log(avenger);
avenger["isActive"] = false;
console.log(avenger);
console.log(avenger["name"]);


console.log(avenger.name.charAt(5));

console.log(avenger.name.slice(0, 3));






let obj2 = {

    nameo: "Blah0",
    
    obj3 : {
        nameo: "Blah1",
        obje4: {
            nameo : "Blah2"



        }       


    }


}




console.log(obj2.obj3.obje4.nameo)







let  obj5 = {
    name1: "aquaman",
    name2  : "spiderman"
}



let  obj6 = {
    name3: "batman",
    name4 : "wonderwoman"
}




let obj7 = {
    obj5 , obj6
}



console.log(obj7);




let obj8 = Object.assign({}, obj5, obj6)

console.log(obj8);



let obj9 = {
    ...obj5 , ...obj6
}



console.log(obj9);



let obj10 = [ 
    {
        series: "Never have i ever",
        releaseDate : 2019 



    },
    

    {
        series: "Only murders in the building", 
        releaseDate  : 2021



    }



]


const Sym = Symbol("111")


let obj77 = {
    [Sym] : "121"
}









console.log(obj10[0].series);


console.log(obj77[Sym]);



console.log(obj6.hasOwnProperty("name3"));

let course = {
    courseInstructor : "Hitesh"
}



const { courseInstructor : instructor } = course;

console.log(instructor );



Object.freeze(course);

course.instructor = "Panish"



console.log(course);


let sym2 =  Symbol(1)


let obj66 = {
[sym2] : 365



}




console.log(obj66[sym2]);