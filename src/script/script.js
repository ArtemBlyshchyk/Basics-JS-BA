console.log("External JS file");

// Naming variables
let firstName = "Artem";
let lastName = "Blyshchyk";

const userName = "Artem";
let userSurname = "Blyshchyk";

/*
let 1name = "Artem";
const name-surname = "Artem Blyshchyk";
let name surname = "Artem Blyshchyk" 
let @name = "Artem"; special symbol "@"
*/

// ==========RESERVED WORDS=============

/*let let = 4;
const function = 5;
let const = 8;
const class = 7;
const return = 19; 
*/

// ======================ARIABLE NAMING STYLES=====================

// camelCase for variables and functions
let myName;

// PascalCase for classes
let MyName;

//snake_case for variables and functions
let my_name;

// SCREAMING_SNAKE_CASE for constants
let MY_NAME;

// =========================SECOND PART OF THE HW========================

// 1. Запитай ім’я користувача та виведи у відповідь “Привіт, *ім’я*”;
/*
let user_name = prompt("What is your name?");
// console.log(`Привіт, ${name}`);
console.log("Привіт, " + user_name + "!");
*/

// 2. Запитай рік народження користувача, порахуй його/її вік і виведи результат. Поточний рік вкажи в коді як константу;
/*
let userBirthYear = Number(prompt("What year were you born?"));
const currentYear = 2026;

let userAge = currentYear - userBirthYear;
console.log("User age: " + userAge + " years");
*/

// 3. Запитай у користувача довжину сторони квадрату і виведи периметр цього квадрата

/*
let squareSide = Number(prompt("Enter the side length of the square!"));

let perimeter = 4 * squareSide;

// console.log("Perimeter of the square is " + perimeter + " units");

//template string:
console.log(`Perimeter of the square is ${perimeter} units`);
*/

// ===================================THIRD PART OF THE HW=====================================

//1. Запитай у користувача радіус кола і виведи площу такої окружності.

/*
let circleRadius = Number(prompt("Enter the radius of the circle!"));

// const circleArea = Math.PI * circleRadius * circleRadius;
const circleArea = Math.PI * circleRadius ** 2;

console.log(`Area of the circle is ${circleArea}`);
*/

//2. Запитай у користувача відстань в кілометрах між двома містами і за скільки годин він хоче дістатися. Порахуй швидкість, з якою необхідно рухатися, щоб встигнути вчасно.

/*
const distance = Number(prompt("Enter distance between cities (km)!"));
const time = Number(prompt("Enter the time (hours)!"));

const speed = distance / time;

// console.log(
//   "Required speed " + Math.round(speed) + " km/h",
// );

console.log(`Required speed: ${Math.round(speed)} km/h`);
*/

// 3. Реалізуй конвертор валют. Користувач вводить долари, програма переводить їх в євро. Курс валют зберігається в константі.

/*
const exchangeRate = 0.8818;
const usdAmount = Number(prompt("Enter amount in USD to convert to EUR!"));
const eurAmount = (usdAmount * exchangeRate).toFixed(2);
console.log(`You will get ${eurAmount} EUR!`);
*/
