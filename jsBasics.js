// let, var, const 

let name = "vijay";

const age = 24;

var city = "Ahmedabad";

console.log(name);

console.log(age);

console.log(city);

// Data types

let color = "Yellow";

let x = 10;

let isCorrect = true;

const person = {firstName:"John", lastName:"Doe"};

const date = new Date("2022-03-25");




console.log(typeof color);
console.log(typeof x);
console.log(typeof isCorrect);
console.log(typeof person);
console.log(typeof date);

// operators 

let a = 10;
let b = 5;

let c = a + b;
console.log("Addition "+c);
let d  = a - b;
console.log("Subtraction "+d); 

let e = a*b;
console.log("Multiplication "+e);

//conditional statements 

let age1 = 20;

if (age1 >= 18){
    console.log("You are eligible to vote.");
}else{
    console.log("You are not eligible to vote.");
}

let res = age1 >= 18 ? "Major" : "Minor";
console.log(res);

//lops

const cars = ["BMW", "Volvo", "Saab", "Ford"];
let len = cars.length;

let text = "";
for (let i = 0; i < len; i++) {
  text += cars[i];
}

console.log(text);

//functions 

function toCelsius(fahrenheit) {
  return (5/9) * (fahrenheit-32);
}

let value = toCelsius(77);

console.log(value);

//array methods

const fruits = ["Banana", "Orange", "Apple", "Mango"];
console.log(fruits.pop());