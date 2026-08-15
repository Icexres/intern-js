function createCounter() {
  let count = 0;

  return function () {
    count++;
    console.log(count);
  };
    c
}

const counter = createCounter();

counter();
counter();
counter();

const anotherCounter = createCounter();

anotherCounter();
anotherCounter();

counter();
