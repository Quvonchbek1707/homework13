function pascal(n) {
  let triangle = [[1]];
  for (let i = 1; i < n; i++) {
    let prev = triangle[i - 1];
    let row = [1];
    for (let j = 1; j < prev.length; j++) {
      row.push(prev[j - 1] + prev[j]);
    }
    row.push(1);
    triangle.push(row);
  }

  let width = triangle[n - 1].join(" ").length;
  for (let row of triangle) {
    let line = row.join(" ");
    console.log(line.padStart((width + line.length) / 2));
  }
}

pascal(6);
