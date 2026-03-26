async function getTodo() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");

    if (!response.ok) {
      throw new Error("Failed to fetch todo");
    }

    const data = await response.json();
    return data;

  } catch (error) {
    console.error('Failed to fetch todo', error);
    throw error;
  }
}

async function getUser() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users/1");

    if (!response.ok) {
      throw new Error("Failed to fetch user");
    }

    const data = await response.json();
    return data;

  } catch (error) {
    console.error('Failed to fetch user', error);
    throw error;
  }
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