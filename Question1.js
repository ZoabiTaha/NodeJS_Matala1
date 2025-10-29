/*
function that takes a number as input and checks if it is divisible by 2, 3, or 5.
function should print:
- 1 if the number is divisible by at least one of these numbers.
- 2 if the number is divisible by at least two of these numbers.
- 3 if the number is divisible by all three numbers.
  0 if the number is not divisible by any of these numbers.
*/
function divideByTwoThreeFive(num) {
  let lastDigit = num % 10;
  let a = Number(
    lastDigit % 2 === 0 || lastDigit % 3 === 0 || lastDigit % 5 === 0
  );

  let b = Number(
    (num % 2 === 0 && num % 3 === 0) ||
      (num % 2 === 0 && num % 5 === 0) ||
      (num % 3 === 0 && num % 5 === 0)
  );

  let c = Number(num % 2 === 0 && num % 3 === 0 && num % 5 === 0);

  let result = a + b + c;

  console.log(result);
}

// Test cases 
divideByTwoThreeFive(11);
divideByTwoThreeFive(5);
divideByTwoThreeFive(6);
divideByTwoThreeFive(30);
