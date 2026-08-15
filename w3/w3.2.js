// //micro vs macro task
// console.log("1");

// setTimeout(() => {
//   console.log("2 - setTimeout");
// }, 0);

// Promise.resolve().then(() => {
//   console.log("3 - Promise");
// });

// console.log("4"); //Synchronous code -> Microtasks(Promise, queueMicrotask)-> Macrotasks(setTimeout, setInterval, etc.)

console.log("1");

setTimeout(() => {
  console.log("2 - timeout");

  Promise.resolve().then(() => {
    console.log("3 - promise inside timeout");
  });
}, 0);

Promise.resolve().then(() => {
  console.log("4 - first promise");
});

Promise.resolve().then(() => {
  console.log("5 - second promise");
});

console.log("6");
