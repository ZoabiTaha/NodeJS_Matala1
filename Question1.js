function divideByTwoThreeFive(num) {
  // Check divisibility by each
  let div2 = Number(num % 2 === 0);
  let div3 = Number(num % 3 === 0);
  let div5 = Number(num % 5 === 0);

  // Sum of true values gives how many divisors match
  let result = div2 + div3 + div5;

  console.log(result);
}

// Test cases
divideByTwoThreeFive(11); // 0 → not divisible by 2,3,5
divideByTwoThreeFive(5); // 1 → divisible by 5
divideByTwoThreeFive(6); // 2 → divisible by 2 & 3
divideByTwoThreeFive(30); // 3 → divisible by 2, 3, 5
