let obj = {
    courseName: "JavaScript",
    price: 1000,
    courseDuration: "3 months",
}



const { courseName: name } = obj;


obj.name = "TypeScript";

console.log(obj);



console.log(JSON.stringify(obj)) // - converts an object to a JSON string

const data = {
    color: "blue",
    count: 7,
    available: true,
    items: ["book", "mug", "lamp"],
};

console.log(JSON.stringify(data, null, 2));




`{

"character": "John",
"age": 30,
"city": "New York"


}`