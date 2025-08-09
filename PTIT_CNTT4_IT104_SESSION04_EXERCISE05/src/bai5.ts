class Rectangle {
    private width: number;
    private height: number;
    constructor(width: number, height: number) {
        this.width = width;
        this.height = height;
    }
    public getwwidth(): number {
        return this.width;
    }
    public getHeight(): number {
        return this.height;
    }
    public setwidth(width: number): void {
        if (width < 0) {
            throw new Error("Width must be a positive number");
        } else {
            this.width = width;
        }

    }
    public setheight(height: number): void {
        if (height < 0) {
            throw new Error("Height must be a positive number");
        } else {
            this.height = height;
        }
    }
    public getArea(): number {
        return this.width * this.height;
    }
    public getPerimeter(): number {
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
