// 1. In the following shopping cart add, remove, edit itemsconst shoppingCart = ['Milk', 
// 'Coffee', 'Tea', 'Honey']
// a. add 'Meat' in the beginning of your shopping cart if it has not been already added
// b. add Sugar at the end of you shopping cart if it has not been already added
// c. remove 'Honey' if you are allergic to honey
// d. modify Tea to 'Green Tea'
const shoppingCart = ['Milk', 'Coffee', 'Tea', 'Honey'];

// a) Add 'Meat' at the beginning
if (!shoppingCart.includes('Meat')) {
  shoppingCart.unshift('Meat');
}

// b) Add 'Sugar' at the end
if (!shoppingCart.includes('Sugar')) {
  shoppingCart.push('Sugar');
}

// c) Remove 'Honey'
const honeyIndex = shoppingCart.indexOf('Honey');
if (honeyIndex !== -1) {
  shoppingCart.splice(honeyIndex, 1);
}

// d) Modify Tea to 'Green Tea'
const teaIndex = shoppingCart.indexOf('Tea');
if (teaIndex !== -1) {
  shoppingCart[teaIndex] = 'Green Tea';
}

console.log(shoppingCart);

// 2. In the webTechs array check if Sass exists in the array and if it exists print 'Sass is a CSS preprocess'. If it does not exist add Sass to the array and print the array.
const webTechs = ['HTML', 'CSS', 'JavaScript', 'React'];

if (webTechs.includes('Sass')) {
  console.log('Sass is a CSS preprocess');
} else {
  webTechs.push('Sass');
  console.log(webTechs);
}

// 3. The following is an array of 10 students ages:
//   const ages = [19, 22, 19, 24, 20, 25, 26, 24, 25, 24]Sort the array and find the min and max age
// Find the median age(one middle item or two middle items divided by two)
// Find the average age(all items divided by number of items)Find the range of the ages(max minus min)Compare the value of (min - average) and (max - average), use abs() method
const ages = [19, 22, 19, 24, 20, 25, 26, 24, 25, 24];

// Sort array
ages.sort((a, b) => a - b);
console.log("Sorted:", ages);

// Min & Max
let min = ages[0];
let max = ages[ages.length - 1];
console.log("Min:", min);
console.log("Max:", max);

// Median
let median;
let mid = Math.floor(ages.length / 2);
median = (ages.length % 2 === 0)
  ? (ages[mid - 1] + ages[mid]) / 2
  : ages[mid];
console.log("Median:", median);

// Average
let sum = 0;
for (let age of ages) sum += age;
let average = sum / ages.length;
console.log("Average:", average);

// Range
console.log("Range:", max - min);

// Compare values
console.log(Math.abs(min - average));
console.log(Math.abs(max - average));

// 4. Print the array like as a sentence: Facebook, Google, Microsoft, Apple, IBM,Oracleand Amazon are big IT companies.
const companies = ['Facebook', 'Google', 'Microsoft', 'Apple', 'IBM', 'Oracle', 'Amazon'];

console.log(`${companies.join(', ')} are big IT companies.`);

// 5. Change each company name to uppercase one by one and print them out
for (let company of companies) {
  console.log(company.toUpperCase());
}

// 6. Develop a small script which generate any number of characters random id
function generateId(length) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let id = '';
  for (let i = 0; i < length; i++) {
    id += chars[Math.floor(Math.random() * chars.length)];
  }
  return id;
}

console.log(generateId(8));

// 7. Write a script which generates a random hexadecimal number.
let hex = '#' + Math.floor(Math.random() * 16777215).toString(16);
console.log(hex);

// 8. This is a fruit array , ['banana', 'orange', 'mango', 'lemon'] reverse the order using loop without using a reverse method.
const fruits = ['banana', 'orange', 'mango', 'lemon'];
let reversed = [];

for (let i = fruits.length - 1; i >= 0; i--) {
  reversed.push(fruits[i]);
}

console.log(reversed);

// 9. Iterate through the array, ["HTML", "CSS", "JS", "React", "Redux", "Node","Express", "MongoDB"] using a for loop or for of loop and print out the items.
const techs = ["HTML", "CSS", "JS", "React", "Redux", "Node", "Express", "MongoDB"];

for (let tech of techs) {
  console.log(tech);
}

// 10. Create a human readable time format using the Date time object
// a. YYYY-MM-DD HH:mm
// b. DD-MM-YYYY HH:mm
// c. DD/MM/YYYY HH:mm
let now = new Date();

let yyyy = now.getFullYear();
let mm = String(now.getMonth() + 1).padStart(2, '0');
let dd = String(now.getDate()).padStart(2, '0');
let hh = String(now.getHours()).padStart(2, '0');
let msin = String(now.getMinutes()).padStart(2, '0');

console.log(`${yyyy}-${mm}-${dd} ${hh}:${msin}`);
console.log(`${dd}-${mm}-${yyyy} ${hh}:${msin}`);
console.log(`${dd}/${mm}/${yyyy} ${hh}:${msin}`);

// COMPLETE ASSIGNMENT 35