//Завдання 2: Виконайте попереднє завдання але використовуючи конструкцію switch/case
const averageGrade = 85;
let result;

switch (true) {
  case averageGrade < 60:
    result = "Незадовільно";
    break;
  case averageGrade <= 70:
    result = "Задовільно";
    break;
  case averageGrade <= 80:
    result = "Добре";
    break;
  case averageGrade <= 90:
    result = "Дуже добре";
    break;
  case averageGrade <= 100:
    result = "Відмінно";
    break;
  default:
    result = "Некоректна оцінка";
}

console.log(result);