// console.log(Math.floor(10/3))
// console.log(Math.ceil(10/3))
// console.log(Math.floor(16/3))

// console.log(10%5)
// console.log(10%4)

// let n = 45797

// console.log(Math.floor(n/10))
// console.log(n)

// let a = -13.33
// let b =12
// console.log(Math.abs(a))
// console.log(Math.abs(b))
// console.log(Math.floor(a))
// console.log(Math.ceil(a))
// console.log(Math.round(a))

// let x = 12.30230

// console.log(Math.trunc(x))
// console.log(Math.pow(4,2))

// console.log(Math.max(19, 13, 78, 48, 57, 88, 298)); // return the max value

// console.log(Math.min(19, 13, 78, 48, 57, 88, 298)); // return the minimum value

// console.log(Math.random()); // gives random value from 0 to 1

// console.log(Math.random().toFixed(2)); // gives value after .

// let age = 3

// if(age >= 18){
//     process.stdout.write("You can vote")
// }else{

//     process.stdout.write("You can't vote")
// }

// let a = 23;
// let b =32;

// if(a>b){
//     console.log(`${a} is a bigger value`)
// }else{
//     console.log(`${b} is a bigger value`)
// }

// let n = 33;

// if(n%2 === 0){
//     console.log("the number is even");
// }else{
//     console.log("the number is odd");
// }

// const prompt = require("prompt-sync")();

// const name = prompt("Enter your name: ");

// console.log(`Hello ${name}`);

// let prompt = require("prompt-sync")()

// let principal = +(prompt("Enter Principal amounnt "))
// let rate = +(prompt("Enter rate "))
// let time = +(prompt("Enter Time "))

// console.log((principal*Math.pow(1 + (rate/100), time)-principal).toFixed(2))

// let OTP = Math.trunc(Math.random()*9000) + 1000;

// console.log(OTP);

// console.log(Math.PI);

// const prompt = require("prompt-sync")()

// let age = +prompt("Enter your Age: ")

// console.log(`Your age is ${age}`)

// if(age >= 18){
//     console.log("You can Vote")
// }else{
//     console.log("You can't Vote")
// }

// const prompt = require("prompt-sync")()

// let marks = +prompt("Enter Your Score: ")
// if(marks > 85 && marks <= 100){
//     console.log("Excellent")
// }else if(marks > 80 && marks <= 85){
//     console.log("Very Good")
// }else if(marks > 70 && marks <= 80){
//     console.log("Good")
// }else{
//     console.log("Study Hard!!!")
// }

// const prompt = require("prompt-sync")()

// let n = +prompt("Enter a Number: ")

// if(n%2 == 0){
//     console.log("The number is Even Number")
// }else{
//     console.log("The Number is Odd Number")
// }

// const prompt = require("prompt-sync")();

// let a = +prompt("Enter a: ");
// let b = +prompt("Enter b: ");
// let c = +prompt("Enter c: ");

// if (a > b && a > c) {
//   console.log(`${a} is the largest number`);
// } else if (b > a && b > c) {
//   console.log(`${b} is the largest Number`);
// } else {
//   console.log(`${c} is the largest number`);
// }

// ===============================

// accept a year and check if its a leap year or not

// const prompt = require("prompt-sync")();

// let year = Number(prompt("Enter a Year: "));

// if (year % 4 == 0 && year % 100 !== 0) {
//   console.log("It's a Leap Year");
// } else if (year % 400 == 0) {
//   console.log("It's a Leap Year");
// } else {
//   console.log("It's Not a Leap Year");
// }

// ====================================

// const prompt = require("prompt-sync")();

// let year = +prompt("Enter a year: ");

// if (year % 4 == 0 && year % 100 !== 0) {
//   console.log("It's a Leap Year");
// } else if (year % 400 == 0) {
//   console.log("It's a Leap Year");
// } else {
//   console.log("It's not a leap Year");
// }

// ====================================

// let isPrime = function (n) {
//   if (n <= 1) return false;
//   if (n == 2) return true;
//   if (n % 2 == 0) return false;
//   for (let i = 3; i * i <= n; i += 2) {
//     if (n % i == 0) return false;
//   }
//   return true;
// };
// var countPrimes = function (n) {
//   let count = 0;
//   for (let i = 2; i < n; i++) {
//     if (isPrime(i)) {
//       count++;
//     }
//   }

//   return count;
// };

// console.log(countPrimes(10));

// ====================================

// let prompt = require("prompt-sync")();
// let day = +prompt("Enter a day: ");

// switch (day) {
//   case 1:
//     console.log("Monday");
//     break;
//   case 2:
//     console.log("Tuesday");
//     break;
//   case 3:
//     console.log("Wednesday");
//     break;
//   case 4:
//     console.log("Thursday");
//     break;
//   case 5:
//     console.log("Friday");
//     break;
//   case 6:
//     console.log("Saturday");
//     break;
//   case 7:
//     console.log("Sunday");
//     break;
//   default:
//     console.log("Invalid day");
// }

// ====================================

// let prompt = require("prompt-sync")();
// let marks = Number(prompt("Enter your marks: "));

// switch(true){
//   case marks >=90 && marks <=100:
//     console.log("Grade A");
//     break;
//   case marks >= 80 && marks < 90:
//     console.log("Grade B");
//     break;
//   case marks >= 70 && marks < 80:
//     console.log("Grade C");
//     break;
//   case marks >= 60 && marks < 70:
//     console.log("Grade D");
//     break;
//   case marks >= 0 && marks < 60:
//     console.log("Grade F");
//     break;
//   default:
//     console.log("Invalid marks");
// }

// ====================================

// let prompt = require("prompt-sync")();

// let consonents = 0;
// let vowels = 0;

// let s = prompt("Enter a string: ");

// for(let i = 0; i< s.length; i++){
//   let ch = s[i].toLowerCase();
//   switch(ch){
//     case 'a':
//     case 'e':
//     case 'i':
//     case 'o':
//     case 'u':
//       vowels++;
//       break;
//     default:
//         consonents++;
//   }
// }
// console.log("Vowels: " + vowels);
// console.log("Consonants: " + consonents);

// ====================================

// let prompt = require("prompt-sync")();

// console.log("Enter 1 for area of rectangle");
// console.log("Enter 2 for area of circle");
// console.log("Enter 3 for area of triangle");

// let n = +prompt("Enter a number: ");

// switch(n){
//   case 1:
//     let len = Number(prompt("Enter the length: "));
//     let breadth = Number(prompt("Enter the breadth: "));
//     console.log("Area: " + (len * breadth));
//     break;

//   case 2:
//     let radius = Number(prompt("Enter the radius: "));
//     console.log("Area: " + (Math.PI * radius * radius).toFixed(2));
//     break;
//   case 3:
//     let base = Number(prompt("Enter the base: "));
//     let height = Number(prompt("Enter the height: "));
//     console.log("Area: " + (0.5 * base * height).toFixed(2));
//     break;
//   default:
//     console.log("Invalid choice");
// }

// day - 7 & 8, look at the lacture videos for more examples

// ====================================

// let prompt = require("prompt-sync")();

// let n = +prompt("Enter a Number: ")

// for(let i = 1; i <= n; i++){
//   console.log(i);
// }

// ====================================

// let prompt = require("prompt-sync")();

// let n = +prompt("Enter a Number: ")

// for(let i = n; i >= 1; i--){
//   console.log(i);
// }

// ====================================

// take a number as input and print its table
// let prompt = require("prompt-sync")();

// let n = +prompt("Enter a Number: ");

// for(let i = 1; i <= 10; i++){
//   console.log(`${n} x ${i} = ${n * i}`);
// }

// ====================================

// sum upto n terms

// let prompt = require('prompt-sync')();
// let n = +prompt("Enter a Number: ")
// let sum = 0;
// for(let i = 0; i<=n; i++){
//   sum += i;
// }
// console.log("Sum: " + sum);

// ====================================

// Print all the factors of number

// let prompt = require("prompt-sync")();
// let n = +prompt("Enter a Number: ")

// for(let i = 1; i<=n; i++){
//     if(n % i === 0){
//         console.log(i);
//     }
// }

// ====================================

// check if a number is prime

// let prompt = require("prompt-sync")();
// let n = Number(prompt("Enter a Number: "));

// function checkPrime(n) {
//   if (n <= 1) {
//     return false;
//   }
//   let total = [];

//   for (let i = 2; i < n; i++) {
//     if (n % i === 0) {
//       total.push(i);
//     }
//   }
//   if(total.length === 0){
//     console.log("It's a Prime Number");
//   } else {
//     console.log("It's not a Prime Number")
//   }
// }

// checkPrime(n)

// ====================================

// let x = 6;
// while(x){
//   console.log(x);
//   x--;
// }

// ====================================

// let prompt = require("prompt-sync")();
// let num = +prompt("Enter a Number: ");

// let count=0;

// for(let i = 1; i <= num; i++){
//   if(num % i === 0){
//     count++;
//   }
// }

// if(count === 2){
//   console.log("It's a Prime Number");
// } else {
//   console.log("It's not a Prime Number");
// }

// ====================================

// lets shorten the previous code

// let prompt = require("prompt-sync")();
// let num = +prompt("Enter a Number: ");

// let count = 0;

// if (num <= 1) {
//   console.log("It's not a Prime Number");
// } else {
//   for (let i = 2; i <= num / 2; i++) {
//     if (num % i === 0) {
//       count++;
//     }
//   }
//   if (count === 0) {
//     console.log("It's a Prime Number");
//   } else {
//     console.log("It's not a Prime Number");
//   }
// }

// ====================================

// let prompt = require("prompt-sync")();
// let num = Number(prompt("Enter a Number: "));
// let count = 0;

// if(num <= 1){
//   console.log("It's not a Prime Number");

// }else{
//   for(let i = 2; i <= Math.sqrt(num); i++){
//     if(num % i == 0)
//       count++;
//   }

//   if(count === 0){
//     console.log("It's a Prime Number");
//   } else {
//     console.log("It's not a Prime Number");
//   }
// }

// ====================================

// let prompt = require("prompt-sync")();
// let num = +prompt("Enter a Number: ");

// if (num === 2) {
//   console.log("It's a Prime Number");
//   return;
// }

// if (num <= 1 || num % 2 === 0) {
//   console.log("It's not a Prime Number");
//   return;
// }

// for (let i = 3; i <= Math.sqrt(num); i += 2) {
//   if (num % i === 0) {
//     console.log("It's not a Prime Number");
//     return;
//   }
// }

// console.log("It's a Prime Number");

// ====================================

// let prompt = require("prompt-sync")();
// let num = +prompt("Enter a Number: ");

// if(num <= 1){
//   console.log("It's not a Prime Number");

// }else if(num == 2){
//   console.log("It's a Prime Number");
// }else if (num % 2 == 0){
//   console.log("It's not a Prime Number");
// }else{
//   let isPrime = true;
//   for(let i = 3; i <= Math.sqrt(num); i += 2){
//     if(num % i == 0){
//       isPrime = false;
//       break;
//     }
//   }
//   if(isPrime){
//     console.log("It's a Prime Number");
//   } else {
//     console.log("It's not a Prime Number");
//   }
// }

// ====================================

// let n = 345;
// let digits = n.toString().split('');
// // console.log(digits);

// let sum = 0;
// let num = digits.map((e)=>{
//    return Number(e)
// })
// // console.log(num)

// num.forEach((e)=>{
//   let fact = 1;
//   for(let i = 1; i <= e; i++){
//     fact *= i;
//     // console.log(fact)
//   }
//   sum += fact;
// })

// console.log(sum);

// ====================================

// for (let i = 1; i <= 5; i++) {
//   if (i == 4) {
//     continue;
//   }
//   console.log(i);
// }

// for (let i = 10; i <= 15; i++) {
//   if (i == 14) {
//     break;
//   }
//   console.log(i);
// }

// ====================================

// let i = 1;
// while(i <= 10){
//   console.log(i);
//   i++;
// }
// ====================================

// let n = 5982;

// let rev = 0;

// while (n > 0) {
//   let rem = n % 10;
//   rev = rev * 10 + rem;
//   n = Math.floor(n / 10);
// }
// console.log(rev);

// ====================================

// let num = 238;
// let rev = 0;

// while(num >0){
//   let rem = num % 10;
//   rev = rev * 10 + rem;
//   num = Math.floor(num / 10);
// }
// console.log(rev);

// ====================================

// let prompt = require("prompt-sync")();
// let num = parseInt(prompt("Enter a number: "));
// let rev = 0;

// while(num > 0){
//   let rem = num % 10;
//   rev = (rev * 10) + rem;
//   num = Math.floor(num / 10);
// }
// console.log(rev);

// ====================================

// let prompt = require("prompt-sync")();
// let num = parseInt(prompt("Enter a number: "));
// let rev = 0;

// while(num > 0){
//   rev = (rev * 10) + (num % 10);
//   num = Math.floor(num / 10);
// }

// console.log(rev);

// ====================================

// function sumOfDigits(n){
//   let sum = 0;
//   while(n > 0){
//     sum += n % 10;
//     n = Math.floor(n / 10);
//   }
//   return sum;
// }
// console.log(sumOfDigits(252));

// ====================================

// let num = 238;
// let rev = 0;
// while(num > 0){
//   rev = (rev * 10) + (num % 10);
//   num = Math.floor(num / 10);
// }
// console.log(rev);

// ====================================

// function isAutomorphic(n) {
//   let square = n * n;

//   while (n > 0) {
//     if (n % 10 !== square % 10) {
//       console.log("It's not automorphic");
//       return;
//     }
//     n = Math.floor(n / 10);
//     square = Math.floor(square / 10);
//   }
//   console.log("It's automorphic");
// }

// isAutomorphic(6);

// ====================================

// let n = 4232523;
// let count = 0;

// while(n > 0){
//   count++;
//   n = Math.floor(n / 10);
// }
// console.log(count);

// ====================================

// let prompt = require("prompt-sync")();
// let num = prompt("Enter a number: ");

// let count = num.length;
// let temp = num;

// if (count !== 10) {
//   console.log("Invalid ISBN Number");
// } else {
//   let ans = 0;
//   let weight = 1;

//   while (temp > 0) {
//     let dig = temp % 10;

//     ans = ans + dig * weight;

//     weight++;
//     temp = Math.floor(temp / 10);
//   }
//   if (ans % 11 === 0) {
//     console.log("Valid ISBN Number");
//   } else {
//     console.log("Invalid ISBN Number");
//   }
// }

// ====================================

// let prompt = require("prompt-sync")();
// let num = +prompt("Enter a number: ");

// let copy = num;
// let count = 0;
// let sq = num * num;
// while(num > 0){
//   count++;
//   num = Math.floor(num / 10);
// }

// if(sq % Math.pow(10, count) === copy){
//   console.log("Automorphic Number");
// } else {
//   console.log("Not an Automorphic Number");
// }

// ====================================

// let i = 10;
// do{
//   console.log(i);
//   i++;
// }while(i <= 9);
// this code will execute at least once because it's a do-while loop

// ====================================

// let prompt = require("prompt-sync")();
// let n;

// do{
//     console.log("Hello World");
//     n = +prompt("Enter a Number: ");

// }while(n==1);

// ====================================

// let prompt = require("prompt-sync")();
// let computer = Math.floor((Math.random() * 100) + 1);

// let user;
// let attempts = 0;

// do{
//   attempts++;
//   user = +prompt("Enter a number between 1 and 100: ");
//   if(user > computer){
//     console.log("Too high! Try again.");
//   } else if(user < computer){
//     console.log("Too low! Try again.");
//   }else if(user === computer){
//     console.log(`Congratulations! You guessed the number correctly. The number is ${computer} and you guessed it in ${attempts} attempts.`);
//   }else{
//     console.log("Invalid input. Please enter a number between 1 and 100.");
//   }
// }while(user != computer);

// ====================================

// let prompt = require("prompt-sync")();

// do{
//   console.log("Enter 1 for addition: ")
//   console.log("Enter 2 for subtraction: ")
//   console.log("Enter 3 for multiplication: ")
//   console.log("Enter 4 for division: ")

//   n = Number(prompt("Enter your choice: "));

//   switch(n){
//     case 1:{

//       let a1 = Number(prompt("Enter first number: "));
//       let b1 = Number(prompt("Enter second number: "));
//       console.log(`Result: ${a1 + b1}`);
//       break;
//     }
//     case 2:{
//       let a2 = Number(prompt("Enter first number: "));
//       let b2 = Number(prompt("Enter second number: "));
//       console.log(`Result: ${a2 - b2}`);
//       break;
//     }
//     case 3:{
//       let a3 = Number(prompt("Enter first number: "));
//       let b3 = Number(prompt("Enter second number: "));
//       console.log(`Result: ${a3 * b3}`);
//       break;
//     }
//     case 4:{
//       let a4 = Number(prompt("Enter first number: "));
//       let b4 = Number(prompt("Enter second number: "));
//       if(b4 !== 0){
//         console.log(`Result: ${a4 / b4}`);
//       } else {
//         console.log("Division by zero is not allowed.");
//       }
//       break;
//     }
//     default:{
//       console.log("Invalid choice");
//       break;
//     }
//   }
//  n = +prompt("Enter 10 to recontinue program: ");
// }while(n == 10);

// ====================================

// const prompt = require("prompt-sync")();
// let n;

// do {
//   console.log("\nEnter 1 for Italian Food");
//   console.log("Enter 2 for Japanese Food");
//   console.log("Enter 3 for Indian Food");
//   console.log("Enter 4 for American Food");

//   n = +prompt("Enter your favorite cuisine number you wish to eat: ");

//   switch (n) {
//     // 🇮🇹 ITALIAN
//     case 1: {
//       console.log("\nEnter 1 for Pizza Margherita");
//       console.log("Enter 2 for Pasta Carbonara");
//       console.log("Enter 3 for Risotto alla Milanese");
//       console.log("Enter 4 for Lasagna");

//       let a = +prompt("Enter Your Favorite dish Number: ");

//       switch (a) {
//         case 1:
//           console.log("Here is your Pizza Margherita 🍕, Enjoy your Meal!!");
//           break;
//         case 2:
//           console.log("Here is your Pasta Carbonara 🍝, Enjoy your Meal!!");
//           break;
//         case 3:
//           console.log(
//             "Here is your Risotto alla Milanese 🍚, Enjoy your Meal!!",
//           );
//           break;
//         case 4:
//           console.log("Here is your Lasagna 🧀, Enjoy your Meal!!");
//           break;
//         default:
//           console.log("Invalid Italian dish choice");
//       }
//       break;
//     }

//     // JAPANESE
//     case 2: {
//       console.log("\nEnter 1 for Sushi");
//       console.log("Enter 2 for Ramen");
//       console.log("Enter 3 for Tempura");
//       console.log("Enter 4 for Okonomiyaki");

//       let a = +prompt("Enter Your Favorite dish Number: ");

//       switch (a) {
//         case 1:
//           console.log("Here is your Sushi 🍣, Enjoy your Meal!!");
//           break;
//         case 2:
//           console.log("Here is your Ramen 🍜, Enjoy your Meal!!");
//           break;
//         case 3:
//           console.log("Here is your Tempura 🍤, Enjoy your Meal!!");
//           break;
//         case 4:
//           console.log("Here is your Okonomiyaki 🥞, Enjoy your Meal!!");
//           break;
//         default:
//           console.log("Invalid Japanese dish choice");
//       }
//       break;
//     }

//     // 🇮🇳 INDIAN
//     case 3: {
//       console.log("\nEnter 1 for Butter Chicken");
//       console.log("Enter 2 for Biryani");
//       console.log("Enter 3 for Paneer Tikka");
//       console.log("Enter 4 for Masala Dosa");

//       let a = +prompt("Enter Your Favorite dish Number: ");

//       switch (a) {
//         case 1:
//           console.log("Here is your Butter Chicken 🍛, Enjoy your Meal!!");
//           break;
//         case 2:
//           console.log("Here is your Biryani 🍚, Enjoy your Meal!!");
//           break;
//         case 3:
//           console.log("Here is your Paneer Tikka 🧀, Enjoy your Meal!!");
//           break;
//         case 4:
//           console.log("Here is your Masala Dosa 🥞, Enjoy your Meal!!");
//           break;
//         default:
//           console.log("Invalid Indian dish choice");
//       }
//       break;
//     }

//     // 🇺🇸 AMERICAN
//     case 4: {
//       console.log("\nEnter 1 for Cheeseburger");
//       console.log("Enter 2 for Fried Chicken");
//       console.log("Enter 3 for Mac and Cheese");
//       console.log("Enter 4 for BBQ Ribs");

//       let a = +prompt("Enter Your Favorite dish Number: ");

//       switch (a) {
//         case 1:
//           console.log("Here is your Cheeseburger 🍔, Enjoy your Meal!!");
//           break;
//         case 2:
//           console.log("Here is your Fried Chicken 🍗, Enjoy your Meal!!");
//           break;
//         case 3:
//           console.log("Here is your Mac and Cheese 🧀, Enjoy your Meal!!");
//           break;
//         case 4:
//           console.log("Here is your BBQ Ribs 🍖, Enjoy your Meal!!");
//           break;
//         default:
//           console.log("Invalid American dish choice");
//       }
//       break;
//     }

//     default:
//       console.log("Invalid cuisine choice");
//   }

//   n = +prompt("\nEnter 10 to continue ordering, any other number to exit: ");
// } while (n === 10);

// ====================================

// function is_abundant(nStr){
//   let sum = 0;
//   let i = 0;
//   while(i <= nStr / 2){
//     if(nStr % i === 0){
//       sum += i;
//     }
//     i++;
//   }

//   if(sum > nStr){
//     console.log("It's an Abundant number");
//   } else {
//     console.log("It's not an Abundant number");
//   }
// }

// is_abundant(9); // Example usage, you can replace 12 with any number you want to check

// ====================================

// function prime_factors(nStr){
//   let i = 2;
//   while(nStr > 1){
//     if(nStr % i === 0){
//       console.log(i);
//       nStr /= i;
//     } else {
//       i++;
//     }
//   }
// }

// prime_factors(30); // Example usage, you can replace 12 with any number you want to check

// ====================================

// function prime_factors(nStr){
//   let i = 2;
//   while(i*i <= nStr){
//     while(nStr % i === 0){
//       console.log(i);
//         nStr = nStr / i;
//     }
//     i++
//   }
//   if(nStr > 1){
//     console.log(nStr);
//   }
// }
// prime_factors(64)

// ====================================

// let nStr = 23153;
// let count = 0;
// while (nStr > 0) {
//   nStr = Math.floor(nStr / 10);
//   count++;
// }

// console.log(count);

// ====================================

// function primeFactors(nStr){
//     if(nStr <= 1) {
//         console.log("No Prime Factors");
//         return;
//     }

//     let i = 2;
//     while(i*i <= nStr){
//         while(nStr % i === 0){
//             console.log(i);
//             nStr = nStr / i;
//         }
//         i++;
//     }
//     if(nStr > 1){
//         console.log(nStr);
//     }
// }

// primeFactors(48);

// ====================================
//Strong Number

// let prompt = require('prompt-sync')();
// let num = parseInt(prompt("Enter a number: "));

// let temp = num;
// let sum = 0;

// while(num > 0){
//     let digit = num % 10;
//     let fact = 1;
//     for(let i = 1; i <= digit; i++){
//         fact *= i;
//     }
//     sum += fact;
//     num = Math.floor(num / 10);
// }

// if(sum === temp){
//     console.log("It's a Strong number");
// } else {
//     console.log("It's not a Strong number");
// }

// ====================================

// let prompt = require("prompt-sync")();
// let num = +prompt("Enter a Number: ");

// for(let i = 1; i <= num; i++){
//     process.stdout.write("⭐");
// }

// ====================================

// let prompt = require("prompt-sync")();
// let n = +prompt("Enter a Number: ");

// for (let i = 1; i <= n; i++) {
//   for (let j = 1; j <= n; j++) {
//     process.stdout.write("⭐");
// }
// console.log("");
// }

// ====================================

// let prompt = require("prompt-sync")();
// let n = Number(prompt("Enter a Number: "));

// for(let i = 1; i <= n; i++){
//     for(let j = 1; j <= i; j++){
//         process.stdout.write("⭐");
//     }
//     console.log("");
// }

// ====================================
// INVERTED RIGHT ANGLE TRIANGLE

// let prompt = require("prompt-sync")();
// let n = Number(prompt("Enter a Number: "));

// for (let i = 1; i <= n; i++) {
//   for (let j = 1; j <= n - i + 1; j++) {
//     process.stdout.write("⭐");
//   }
//   console.log("");
// }

// ====================================
// INVERTED RIGHT ANGLE TRIANGLE

// let prompt = require("prompt-sync")();
// let n = Number(prompt("Enter a Number: "));

// for (let i = n; i >= 1; i--){
//     for(let j = 1; j <= i; j++){
//         process.stdout.write("⭐");
//     }
//     console.log("");
// }

// ====================================
// INVERTED RIGHT ANGLE TRIANGLE (ALTERNATE METHOD)

// let prompt = require("prompt-sync")();
// let n = +prompt("Enter a Number: ");

// for (let i = 1; i <= n; i++) {
//     for (let j = n; j >=i; j--) {
//         process.stdout.write("⭐");
//     }
//     console.log("");
// }

// ====================================

// let prompt = require("prompt-sync")();
// let n = Number(prompt("Enter a Number: "));

// for(let i = 1; i <= n; i++){
//     for(let j = 1; j <=n ; j++){
//     process.stdout.write("⭐");

//     }
//     console.log("");
// }

// ====================================

// let prompt = require("prompt-sync")();
// let n = Number(prompt("Enter a Number: "));

// for(let i = 1; i <= n; i++){
//     for(let j = 1; j<=i; j++){
//         process.stdout.write("⭐");
//     }
//     console.log("");
// }

// ====================================

// let prompt = require("prompt-sync")();
// let n = Number(prompt("Enter a Number: "));

// for(let i = 1; i <= n; i++){
//     for(let j = 1; j <=n-i+1; j++){
//         process.stdout.write("⭐");
//     }
//     console.log("");
// }

// ====================================

// let prompt = require("prompt-sync")();
// let n = Number(prompt("Enter a Number: "));

// for(let i = 1; i <= n; i++){
//     for(let j = n; j >= i; j--){
//         process.stdout.write("⭐");
//     }
//     console.log("");
// }

// ====================================

// let prompt = require("prompt-sync")();
// let n = Number(prompt("Enter a Number: "));

// for(let i = n; i >= 1; i--){
//     for(let j = 1; j <= i; j++){
//         process.stdout.write("⭐");
//     }
//     console.log("");
// }

// ====================================

// let prompt = require("prompt-sync")();
// let n = Number(prompt("Enter a Number: "));

// for (let i = 1; i <= n; i++) {
//   // inverted
//   for (let j = 1; j <= n - i; j++) {
//     process.stdout.write("  ");
//   }
//   for (let j = 1; j <= i; j++) {
//     process.stdout.write("⭐");
//   }
//   console.log("");
// }

// ====================================

// let prompt = require("prompt-sync")();
// let n = Number(prompt("Enter a Number: "));

// for(let i = n; i>=1; i--){
//     for(let j = 1; j<=n-i; j++){
//         process.stdout.write("  ");
//     }
//     for(let j = 1; j<=i; j++){
//         process.stdout.write("⭐");
//     }
//     console.log("");
// }


// ====================================


// let prompt = require("prompt-sync")()
// let n = Number(prompt("Enter a Number: "));
// let ans = 0;
// let copy = n;


// while(n>0){
//     let dig = n % 10;
//     let fact =  1;

//     for(let i = 1; i <= dig; i++){
//         fact *= i;
//     }
//     ans += fact;
//     n = Math.floor(n / 10);
// }

// if(ans === copy){
//     console.log("It's a Strong Number");
// }else{
//     console.log("It's not a Strong Number");
// }

// ====================================

// let prompt = require("prompt-sync")();
// let n = Number(prompt("Enter a Number: "));

// for(let i = 1; i <= n; i++){
//     process.stdout.write("⭐");
// }

// ====================================

// let prompt = require("prompt-sync")();
// let n = Number(prompt("Enter a Number: "));

// for(let i = 1; i <= n; i++){
//     for(let j = 1; j <= n; j++){
//         process.stdout.write("⭐");
//     }
//     console.log("");
// }


// ====================================

// let prompt = require("prompt-sync")();
// let n = +prompt("Enter a Number: ");

// for(let i = 1; i<= n; i++){
//     for(let j = 1; j <= i; j++){
//         process.stdout.write("⭐");
//     }
//     console.log("");
// }



// ====================================


let prompt = require("prompt-sync")();
let n = +prompt("Enter a Number: ");


for(let i = 1; i <= n; i++){
    for(let j = 1; j <=n-i+1; j++){
        process.stdout.write("⭐");
    }
    console.log("");
}















// ====================================
// ====================================
// ====================================
// ====================================
// ====================================
// ====================================
// ====================================
// ====================================
// ====================================
// ====================================
// ====================================
// ====================================
// ====================================
// ====================================
// ====================================
// ====================================
// ====================================
// ====================================
// ====================================
// ====================================
// ====================================
// ====================================
