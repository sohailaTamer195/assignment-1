// assignment 1
// 1.
// let str ="123"
// let num = Number(str)+7
// console.log(num)

//2.
// function checkIFfalsy(value){ 
//     if(value){
//        return "VALID"
//     }else{
//        return "INVALID"
//     }
// }
// console.log(checkIFfalsy(0))
// console.log(checkIFfalsy(undefined))

//3.
// for (let i = 1; i <= 10; i++) {
//   if (i % 2 === 0) {
//     continue;
//   }
//   console.log(i);
// }

//4.
// let numbers = [1, 2, 3, 4, 5];
// let evenNumbers = numbers.filter(num => num % 2 === 0);

// console.log(evenNumbers);

//5.
// let arr1 = [1, 2, 3];
// let arr2 = [4, 5, 6];

// let merged = [...arr1, ...arr2];
// console.log(merged); 

//6.
// function getDay(number) {
//   switch (number) {
//     case 1: return "Sunday";
//     case 2: return "Monday";
//     case 3: return "Tuesday";
//     case 4: return "Wednesday";
//     case 5: return "Thursday";
//     case 6: return "Friday";
//     case 7: return "Saturday";
//     default: return "Invalid day";
//   }
// }

// console.log(getDay(5)); 

//7.
// let numbers=["a","ab","abc","abcd"]
// let lengths = numbers.map(str => str.length);
// console.log(lengths);

//8.
// function ifdivisibleby3AND5(num){
//     if(num % 3 === 0 && num % 5 === 0){
//         return "divisible by both ";
//     }else{
//         return "not divisible by both ";
//     }
// }
// console.log(ifdivisibleby3AND5(15))


//9.
// const square = (num) => num * num;
// console.log(square(9));

//10.
// function formatPerson({ name, age }) {
//   return `${name} is ${age} years old`;
// }

// const person = { name: "John", age: 25 };
// console.log(formatPerson(person)); 

//11.
// function sum(...numbers) {
//   return numbers.reduce((total, num) => total + num, 0);
// }

// console.log(sum(1, 2, 3, 4, 5)); 

//12.
// function getSuccess() {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve("Success");
//     }, 3000);
//   });
// }

// getSuccess().then(message => console.log(message)); 

//13.
// function findLargest(arr) {
//   return Math.max(...arr);
// }
// console.log(findLargest([1,3,7,2,4]));

//14.

// function getKeys(obj) {
//   return Object.keys(obj);
// }

// console.log(getKeys({ name: "John", age: 30 })); 



//15.
// function SplitString(str){
    
//     return str.split(" ");
// }
// console.log(SplitString("The Quick Brown Fox"));