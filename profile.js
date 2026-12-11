// profile.js - my profile card
const firstName = "Tengiz";
const lastName = "Piriashvili";
const country = "Georgia";
const city = "Tbilisi";
let age = 30;
let sessionsDone = 1;
const isStudent = true;

sessionsDone = sessionsDone + 1;

console.log(`Hi, I am ${firstName} ${lastName}. I live in ${city}, ${country} and I am ${age} years old.`);
console.log(`Student status: ${isStudent}. Sessions completed: ${sessionsDone}.`);

console.log(typeof lastName);
console.log(typeof age);
console.log(typeof isStudent);