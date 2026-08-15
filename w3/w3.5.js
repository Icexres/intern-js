const globalName = "Global";

function outer() {
  const outerName = "Outer";

  function inner() {
    const innerName = "Inner";

    console.log(globalName);
    console.log(outerName);
    console.log(innerName);
  }

  inner();
}
outer();
// console.log(outerName); error
