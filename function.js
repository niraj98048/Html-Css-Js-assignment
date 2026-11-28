// ===== FUNCTIONS =====

// Q1
function greet() {
  console.log("Welcome to JavaScript Programming!");
}
greet();

// Q2
function displayName(name) {
  console.log("Hello, " + name + "! Welcome to the class.");
}
displayName("Ram");

// Q3
function addNumbers(a, b) {
  console.log("Sum:", a + b);
}
addNumbers(10, 20);

// Q4
function findSquare(num) {
  console.log("Square:", num * num);
}
findSquare(5);

// Q5
function calculateArea(length, width) {
  return length * width;
}
let area = calculateArea(10, 5);
console.log("Area:", area);

// Q6
function checkEvenOdd(num) {
  if (num % 2 === 0) console.log("Even Number");
  else console.log("Odd Number");
}
checkEvenOdd(7);

// Q7
function findLargest(a, b) {
  if (a > b) console.log("Largest Number:", a);
  else if (b > a) console.log("Largest Number:", b);
  else console.log("Both numbers are equal.");
}
findLargest(25, 40);

// Q8
function calculateSum(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum;
}
let result = calculateSum([10, 20, 30, 40, 50]);
console.log("Total Sum:", result);

// Q9
function calculateGrade(marks) {
  if (marks < 0 || marks > 100) return "Invalid Marks";
  else if (marks >= 90) return "A+";
  else if (marks >= 80) return "A";
  else if (marks >= 70) return "B";
  else if (marks >= 60) return "C";
  else if (marks >= 50) return "D";
  else return "F";
}
console.log("Student Grade:", calculateGrade(85));
console.log("Student Grade:", calculateGrade(45));
console.log("Student Grade:", calculateGrade(120));

// Q10
const multiplyNumbers = (a, b) => {
  return a * b;
};
console.log("Multiplication:", multiplyNumbers(5, 4));

// Q11. Student Result Management System
function getStudentName() {
  return prompt("Enter student name:");
}

function getMarks() {
  let m1 = Number(prompt("Enter marks for Subject 1:"));
  let m2 = Number(prompt("Enter marks for Subject 2:"));
  let m3 = Number(prompt("Enter marks for Subject 3:"));
  return [m1, m2, m3];
}

function calculateTotal(m1, m2, m3) {
  return m1 + m2 + m3;
}

function calculatePercentage(total) {
  return (total / 300) * 100;
}

function gradeFromPercentage(p) {   // same logic as Q9, applied to percentage
  if (p >= 90) return "A+";
  else if (p >= 80) return "A";
  else if (p >= 70) return "B";
  else if (p >= 60) return "C";
  else if (p >= 50) return "D";
  else return "F";
}

function checkResult(m1, m2, m3) {
  if (m1 >= 40 && m2 >= 40 && m3 >= 40) return "PASS";
  return "FAIL";
}

function displayResult() {
  let name = getStudentName();
  let [m1, m2, m3] = getMarks();
  let total = calculateTotal(m1, m2, m3);
  let percentage = calculatePercentage(total);
  console.log("Student Name:", name);
  console.log("Subject 1:", m1);
  console.log("Subject 2:", m2);
  console.log("Subject 3:", m3);
  console.log("Total Marks:", total);
  console.log("Percentage: " + percentage.toFixed(2) + "%");
  console.log("Grade:", gradeFromPercentage(percentage));
  console.log("Result:", checkResult(m1, m2, m3));
}
displayResult();   // main program