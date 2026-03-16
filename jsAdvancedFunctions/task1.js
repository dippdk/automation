// Завдання 1 - Callbacks

function handleNum(num, handleEven, handleOdd) {
  if (num % 2 === 0) {
    handleEven();
  } else {
    handleOdd();
  }
}

function handleEven() {
  console.log("number is even");
}

function handleOdd() {
  console.log("number is odd");
}

handleNum(8, handleEven, handleOdd);
handleNum(5, handleEven, handleOdd);