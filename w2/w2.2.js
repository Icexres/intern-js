console.log("Creating object:");
let student = {
    name: "Ram",
    age: 21,
    course: "JavaScript"
};
console.log(student);

console.log("Accessing each element of the object:");
console.log(student.name);
console.log(student.age);

let car = {
    name: "Porsche",
    model: 911
};

console.log(car["name"]);
console.log(car["model"]);

console.log("updating object:");
car.name = "Toyota";
car.model = 2020;
console.log(car);

console.log("deleting object property:");
delete car.name;
console.log(car);

console.log("object inside object:");
let studentss = {
    name: "Ram",
    address: {
        city: "Kathmandu",
        country: "Nepal"
    }
};

console.log(studentss.address.city);

console.log("array of array:");
let students = [
    { name: "Ram", age: 20 },
    { name: "Sita", age: 21 },
    { name: "Hari", age: 22 }
];

console.log(students[0].name);
console.log(students[1].age);

console.log("loop through object:");
for (let key in student) {
    console.log(key, student[key]);
}