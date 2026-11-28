// Q1. Create and display an array
let students = ["Ram", "Hari", "Sita", "Gita", "Shyam"];
for (let i = 0; i < students.length; i++) {
  console.log(students[i]);
}
 
// Q2. Add element with push()
let fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"];
let newFruit = prompt("Enter a new fruit name:");
fruits.push(newFruit);
console.log(fruits);
 
// Q3. Remove last element with pop()
let nums6 = [10, 20, 30, 40, 50, 60];
nums6.pop();
console.log(nums6);
 
// Q4. Remove first element with shift()
let cities = ["Kathmandu", "Pokhara", "Lalitpur", "Bhaktapur", "Biratnagar"];
cities.shift();
console.log(cities);
 
// Q5. Add element at beginning with unshift()
let languages = ["JavaScript", "Python", "Java", "C"];
languages.unshift("PHP");
console.log(languages);
 
// Q6. Search an element with includes()
let names = ["Ram", "Hari", "Sita", "Gita", "Shyam", "Mina", "Rita", "Bimal"];
let searchName = prompt("Enter a student name:");
if (names.includes(searchName)) {
  console.log("Student Found");
} else {
  console.log("Student Not Found");
}
 
// Q7. Sum of array elements
let numbers = [10, 20, 30, 40, 50];
let sum = 0;
for (let i = 0; i < numbers.length; i++) {
  sum += numbers[i];
}
console.log("Total Sum:", sum);
 
// Q8. Largest number
let nums7 = [12, 45, 7, 89, 23, 56, 10];
let largest = nums7[0];
for (let i = 1; i < nums7.length; i++) {
  if (nums7[i] > largest) largest = nums7[i];
}
console.log("Largest Number:", largest);
 
// Q9. Update an element (index 2 = third item)
let subjects = ["Math", "Science", "English", "Nepali", "Social"];
subjects[2] = "JavaScript";
console.log(subjects);
 
// Q10. Reverse an array
let arr = [10, 20, 30, 40, 50];
console.log(arr.slice().reverse());          // built-in method
let reversed = [];                            // loop challenge
for (let i = arr.length - 1; i >= 0; i--) {
  reversed.push(arr[i]);
}
console.log(reversed);
 
// Q11. Student Marks Management System
let marks = [75, 45, 90, 32, 60];
 
// 1. Display all marks
for (let i = 0; i < marks.length; i++) console.log("Mark", i + 1, ":", marks[i]);
 
// 2. Add a new mark
marks.push(85);
 
// 3. Remove the last mark
marks.pop();
 
// 4. Total
let total = 0;
for (let i = 0; i < marks.length; i++) total += marks[i];
console.log("Total Marks:", total);
 
// 5. Average
console.log("Average Marks:", total / marks.length);
 
// 6 & 7. Highest and lowest
let highest = marks[0], lowest = marks[0];
for (let i = 1; i < marks.length; i++) {
  if (marks[i] > highest) highest = marks[i];
  if (marks[i] < lowest) lowest = marks[i];
}
console.log("Highest:", highest, "Lowest:", lowest);
 
// 8 & 9. Count and display passed students
let passCount = 0;
for (let i = 0; i < marks.length; i++) {
  if (marks[i] >= 40) {
    passCount++;
    console.log("Passed:", marks[i]);
  }
}
console.log("Students Passed:", passCount);
 
// 10. Updated array
console.log("Updated Array:", marks);
 