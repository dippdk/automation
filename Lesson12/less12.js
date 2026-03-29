function saySmthNice(phrase, delay) {
  setTimeout(() => {
    console.log(`${phrase}!`);
  }, delay);
}

saySmthNice("You are amazing", 1000);
