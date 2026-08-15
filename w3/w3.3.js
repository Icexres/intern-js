function fetchUser() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        id: 1,
        name: "Alice",
        role: "Developer"
      });
    }, 1000);
  });
}

console.log("Fetching user...");

fetchUser().then((user) => {
  console.log("User received:");
  console.log(user);
});
console.log("This runs immediately");


async function getUser() {
  console.log("Starting async function...");

  const user = await fetchUser();

  console.log("User received with async/await:");
  console.log(user);
}

getUser();

console.log("After calling getUser()");
