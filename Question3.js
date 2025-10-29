// Define an array of integers
const numbers = [0, 5, -3, 0, 7, 0, 2, 10, 0];

// Count how many zeros using a conditional (?:) expression (no if)
const zeroCount = numbers.reduce(
  (count, num) => count + (num === 0 ? 1 : 0),
  0
);

// Print the result
console.log("Number of zeros in the array:", zeroCount);
