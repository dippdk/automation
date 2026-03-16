const users = [
  { name: "Emma", email: "emma@email.com", age: 17 },
  { name: "Liam", email: "liam@email.com", age: 25 },
  { name: "Olivia", email: "olivia@email.com", age: 31 }
];

for (const { name, age } of users) {
  console.log(`${name} is ${age} years old`);
}