function squareDigits(n) {
  return Number(String(n).split("").map(d => (d * d).toString()).join(""));
}

console.log(squareDigits(3221));
console.log(squareDigits(3219));
