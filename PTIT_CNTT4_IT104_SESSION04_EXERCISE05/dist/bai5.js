class Rectangle {
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }
    getwwidth() {
        return this.width;
    }
    getHeight() {
        return this.height;
    }
    setwidth(width) {
        if (width < 0) {
            throw new Error("Width must be a positive number");
        }
        else {
            this.width = width;
        }
    }
    setheight(height) {
        if (height < 0) {
            throw new Error("Height must be a positive number");
        }
        else {
            this.height = height;
        }
    }
    getArea() {
        return this.width * this.height;
    }
    getPerimeter() {
        return 2 * (this.width + this.height);
    }
}
const rectangle = new Rectangle(5, 10);
console.log(" chiều dài", rectangle.getwwidth());
console.log(" chieu rong", rectangle.getHeight());
console.log(" diện tích", rectangle.getArea());
console.log(" chu vi", rectangle.getPerimeter());
rectangle.setwidth(15);
console.log("Chiều dài mới:", rectangle.getwwidth());
rectangle.setheight(20);
console.log("Chiều rộng mới:", rectangle.getHeight());
console.log("Diện tích mới:", rectangle.getArea());
console.log("Chu vi mới:", rectangle.getPerimeter());
