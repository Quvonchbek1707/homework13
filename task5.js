class Circle {
  constructor(radius) {
    this.radius = Number(radius);
  }

  getArea() {
    return Math.PI * this.radius * this.radius;
  }

  getPerimeter() {
    return 2 * Math.PI * this.radius;
  }
}

const test1 = new Circle(3);
const test2 = new Circle(5);

console.log("Radius 3 -> Area:", test1.getArea());
console.log("Radius 5 -> Area:", test2.getArea());
console.log("Radius 3 -> Perimeter:", test1.getPerimeter());
console.log("Radius 5 -> Perimeter:", test2.getPerimeter());
