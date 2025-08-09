class Employee {
    constructor(name, company, phone) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    printInfo() {
        console.log(`
            tên nhân viên : ${this.name},
            công ty: ${this.company},
            số điện thoại: ${this.phone}
        `);
    }
}
const employee1 = new Employee(" đinh quốc khánh", "PTIT", 123456789);
employee1.printInfo();
