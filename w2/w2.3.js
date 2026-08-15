function greet(name) {
    console.log("Hello " + name);
}

greet("ice");
greet("USA");


function add(a, b) {
    return a + b;
}

let result = add(10, 20);
console.log(result);

console.log("arrow function");
const addArrow = (a, b) => {
    return a + b;
};

let resultArrow = addArrow(20, 30);
console.log(resultArrow);

let fruits = ["Apple", "Banana", "Mango"];
fruits.forEach(function(fruit) {
    console.log(fruit);
});

console.log("map function");
let numbers = [1, 2, 3];
let doubled = numbers.map(num => num * 2);

console.log(doubled); //map creates new array

//filter function
console.log("filter function");
let num = [10, 25, 30, 15];
let res = num.filter(nums => nums > 20);

console.log(res);

//find function
console.log("find function");
let n = [10, 20, 30, 40];
let re = n.find(num => num > 25);

console.log(re);

//includes function
console.log(fruits.includes("Banana"));
console.log(fruits.includes("Orange"));

//reduce function
console.log("reduce function");
let numberss = [10, 20, 30];
let total = numberss.reduce((sum, num) => sum + num, 0);

console.log(total);