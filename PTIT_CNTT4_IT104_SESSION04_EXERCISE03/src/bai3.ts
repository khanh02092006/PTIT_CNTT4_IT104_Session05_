class Employee {
    public name: string;
    protected company: string;
    private phone: number;
    constructor(name: string, company: string, phone: number) {
        this.name = name;
        this.company = company;
        this.phone = phone;

    }
    public printInfo(): void {
        console.log(`
            tên nhân viên : ${this.name},
            công ty: ${this.company},
            số điện thoại: ${this.phone}
        `);
    }



}
const employee1 = new Employee(" đinh quốc khánh", "PTIT", 123456789);
employee1.printInfo();