// Q1. Create and display an object
let student = { name: "Ram", age: 20, section: "A", course: "JavaScript" };
console.log(student.name, student.age, student.section, student.course);
 
// Q2. Access properties
let employee = { name: "John", age: 25, salary: 30000, department: "IT" };
console.log("Name:", employee.name);
console.log("Salary:", employee.salary);
 
// Q3. Add new properties
let book = { title: "JavaScript Basics", author: "David", price: 500 };
book.publisher = "ABC Publication";
book.pages = 250;
console.log(book);
 
// Q4. Update properties
let mobile = { brand: "Samsung", model: "Galaxy A15", price: 25000, color: "Black" };
mobile.price = 30000;
mobile.color = "Blue";
console.log(mobile);
 
// Q5. Delete a property
let car = { brand: "Toyota", model: "Corolla", year: 2022, color: "White" };
delete car.color;
console.log(car);
 
// Q6. Check whether a property exists
let user = { username: "admin", email: "admin@gmail.com", password: "12345" };
if ("email" in user) {
  console.log("Email property exists");
} else {
  console.log("Email property does not exist");
}
 
// Q7. Loop through an object
let product = { name: "Laptop", brand: "Dell", price: 80000, quantity: 5 };
for (let key in product) {
  console.log(key + ": " + product[key]);
}
 
// Q8. Total price
let shoppingCart = { laptop: 80000, mouse: 1500, keyboard: 2500, headphones: 3000 };
let total = 0;
for (let item in shoppingCart) {
  total += shoppingCart[item];
}
console.log("Total Price:", total);
 
// Q9. Update property using prompt()
let student9 = { name: "Ram", age: 20, section: "A", address: "Kathmandu" };
student9.address = prompt("Enter a new address:");
console.log(student9);
 
// Q10. Check a specific value
let student10 = { name: "Hari", age: 21, section: "B", marks: 85 };
if (student10.marks >= 40) {
  console.log("Student Passed");
} else {
  console.log("Student Failed");
}
 
// Q11. Student Management System Using Objects
let s = {
  name: "Ram", rollNumber: 101, section: "A",
  age: 20, marks: 75, address: "Kathmandu"
};
 
// 1. Display all details
console.log("Initial:", s);
 
// 2. Add phone number
s.phone = prompt("Enter phone number:");
 
// 3. Update address
s.address = prompt("Enter new address:");
 
// 4. Update marks
s.marks = Number(prompt("Enter new marks:"));
 
// 5. Pass / fail
if (s.marks >= 40) console.log("Result: Passed");
else console.log("Result: Failed");
 
// 6. Add college
s.college = "ABC College";
 
// 7. Delete age
delete s.age;
 
// 8. Check rollNumber
console.log("rollNumber exists?", "rollNumber" in s);
 
// 9. Loop through all properties
for (let key in s) {
  console.log(key + ": " + s[key]);
}
 
// 10. Final object
console.log("Final Object:", s);
 