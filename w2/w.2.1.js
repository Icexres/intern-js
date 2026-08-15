if (true) {
    var x= 5;
    let a = 10;
    const b = 20;
}
console.log(x); // 5 because var is function-scoped so displays
// console.log(a); // Error because let and const are block-scoped
// console.log(b); // Error because let and const are block-scoped

//creating array
let fruits = ["Apple", "Banana", "Mango"];
console.log(fruits);

console.log(fruits[0]);
console.log(fruits[2]);

fruits[1] = "Orange";
console.log(fruits);

let fruit = ["Apple", "Banana"]; //pushing new element to the array
console.log("Pushing new element to the array:");
fruit.push("Mango");
console.log(fruit);

let farray = ["car", "toy", "bike"]; //  poping elements off array
console.log("Popping off last element of the array:");
farray.pop();
console.log(farray);
console.log(farray.length);

let car = ["Toyota", "Porsche", "BMW"]; //  shifting elements off array
console.log("Shifting first element off the array:");
car.shift();
console.log(car);

for (let xy of car) {
    console.log(xy);
}