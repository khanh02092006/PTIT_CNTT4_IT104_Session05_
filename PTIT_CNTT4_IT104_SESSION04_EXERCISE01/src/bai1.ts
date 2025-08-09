class Vehicle {
    //  khai báo các thuộc tính 
    name: string;
    year: number;
    company: string;

    constructor(name: string, year: number, company: string) {
        this.name = name;
        this.year = year;
        this.company = company;


    }
}
const Vehicle1 = new Vehicle("Toyota", 2020, "Toyota Motor Corporation");
const Vehicle2 = new Vehicle("Honda", 2019, "Honda Motor Co., Ltd.");
console.log(` tên xe:${Vehicle1.name}, năm sản xuất: ${Vehicle1.year}, công ty sản xuất: ${Vehicle1.company}`);    