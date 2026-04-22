function getTodo() {
  return fetch("https://jsonplaceholder.typicode.com/todos/1")
    .then((response) => {
      if (!response.ok) {
        throw new Error("Failed to fetch todo");
      }
      return response.json();
    });
}

function getUser() {
  return fetch("https://jsonplaceholder.typicode.com/users/1")
    .then((response) => {
      if (!response.ok) {
        throw new Error("Failed to fetch user");
      }
      return response.json();
    });
}

const allPromises = Promise.all([getTodo(), getUser()]);
const racePromises = Promise.race([getTodo(), getUser()]);

allPromises
  .then(([todo, user]) => {
    console.log("Promise.all result:");
    console.log("Todo:", todo);
    console.log("User:", user);
  })
  .catch((error) => {
    console.log("Promise.all error:", error);
  });

racePromises
  .then((result) => {
    console.log("Promise.race result:");
    console.log(result);
  })
  .catch((error) => {
    console.log("Promise.race error:", error);
  });