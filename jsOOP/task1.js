const Book = require("./Book");
const EBook = require("./EBook");

// Book instances
const book1 = new Book("The Return", "Hisham Matar", 2016);
const book2 = new Book("Norwegian Wood", "Haruki Murakami", 1987);

// EBook instance
const ebook1 = new EBook("Clean Code", "Robert C. Martin", 2008, "PDF");

// printInfo
book1.printInfo();
book2.printInfo();
ebook1.printInfo();

// getters and setters
book1.title = "The Return: Fathers, Sons and the Land in Between";
console.log(book1.title);

ebook1.fileFormat = "EPUB";
console.log(ebook1.fileFormat);

// static method in Book
const oldestBook = Book.findOldestBook([book1, book2, ebook1]);
console.log("Oldest book:");
oldestBook.printInfo();

// static method in EBook
const ebookFromBook = EBook.fromBook(book2, "MOBI");
console.log("Created from Book:");
ebookFromBook.printInfo();