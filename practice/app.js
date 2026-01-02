let grade = 85;

if (grade < 60) {
  console.log("F");
} else if (grade < 70) {
  console.log("D");
} else if (grade < 80) {
  console.log("C");
} else if (grade < 90) {
  console.log("B"); // This will run
} else {
  console.log("A");
}

let name = prompt("Please enter your name:");
if (name !== null) {
  console.log("Hello, " + name + "!");
}

let number;
do {
  let input = prompt("Enter a number between 1 and 100:");
  if (input === null) break; // Allow cancellation
  number = Number(input);
} while (isNaN(number) || number < 1 || number > 100);


var student = ["Aryam", "Afifa", "Bisma", "Anusha", true];
console.log ("welcome" +student[1]);
console.log (5+student[3]);
console.log (2+ student[4]);
 student[2]="ayesha"
 console.log (student)
 

 let fruits = ['apple', 'banana'];
let newLength = fruits.push('orange');

console.log(fruits); // Output: ['apple', 'banana', 'orange']
console.log(newLength); // Output: 3

let numbers = [1, 2, 3, 4];
let lastElement = numbers.pop();

console.log(numbers); // Output: [1, 2, 3]
console.log(lastElement); // Output: 4
