const person = {
  firstName: "Piper",
  lastName: "Goldfish",
  age: 7,
};

person.email = "piper@kid.com";

delete person.age;

console.log(person);