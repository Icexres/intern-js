// const user = {
//   name: "Alice"
// };

// console.log(user.name);
// console.log(Object.getPrototypeOf(user));
// console.log(Object.getPrototypeOf(user) === Object.prototype);

// console.log(user.toString());
// console.log("=========================")

// const personMethods = {
//   greet() {
//     console.log(`Hello, I'm ${this.name}`);
//   }
// };

// const person = Object.create(personMethods);
// person.name = "ice";
// person.greet();

// function Person(name) {
//   this.name = name;

//   this.greet = function () {
//     console.log(`Hello, I'm ${this.name}`);
//   };
// }

// const person1 = new Person("Alice");
// const person2 = new Person("Bob");

// console.log(person1.greet === person2.greet);
console.log("===========================");
function Person(name) {
  this.name = name;
}

Person.prototype.greet = function () {
  console.log(`Hello, I'm ${this.name}`);
};

const person1 = new Person("Alice");
const person2 = new Person("Bob");

console.log(person1.greet === person2.greet);
