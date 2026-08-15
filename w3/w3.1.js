console.log("1. Program started");

function first() {
  console.log("2. Inside first()");
  second();
  console.log("5. Back inside first()");
}

function second() {
  console.log("3. Inside second()");
  third();
  console.log("4. Back inside second()");
}

function third() {
  console.log("Inside third()");
}
first();
console.log("6. Program finished");


function calculateTotal(price, quantity) {
  const total = price * quantity;
  console.log(`Total: ${total}`);
  return total;
}

function createOrder() {
  const price = 100;
  const quantity = 3;

  return calculateTotal(price, quantity);
}

console.log("Order total:", createOrder());

// event loop
console.log("1");

setTimeout(() => {
  console.log("2");
}, 0);

console.log("3"); // output 1 3 2 synchronous code first then asynchronous code



