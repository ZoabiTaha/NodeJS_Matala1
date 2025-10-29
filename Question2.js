// Print all prime numbers less than 237
for (let n = 2; n < 237; n++) {
  let isPrime = true;

  // Check divisibility from 2 up to sqrt(n)
  for (let d = 2; d * d <= n; d++) {
    // If divisible, mark as not prime using logical operators only
    // (n % d === 0) returns true if divisible, we cast it to number and update
    isPrime = isPrime && !(n % d === 0);
  }

  // Use short-circuit logic to print only if isPrime is true
  isPrime && console.log(n);
}
