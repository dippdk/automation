const chalk = require("chalk");

console.log(chalk.green("HW 3.1 done"));
console.log(chalk.blue.bold("by Diana"));

console.log(
  chalk.bgRgb(199, 20, 250).black.bold("Custom RGB background works!")
);

console.log(
  chalk.rgb(100, 200, 15)("RGB text color works too")
);