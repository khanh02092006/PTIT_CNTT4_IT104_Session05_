class Vehicle {
    constructor(id, name, year, company) {
        this.id = id;
        this.name = name;
        this.year = year;
        this.company = company;
    }
    printInfo() {
        console.log(`
            ID: ${this.id},
            Name: ${this.name},
            Year: ${this.year},
            Company: ${this.company}
        `);
    }
}
const v1 = new Vehicle(1, "Toyota", 2020, "Toyota Motor Corporation");
v1.printInfo();
console.log("ID:", v1.id);
