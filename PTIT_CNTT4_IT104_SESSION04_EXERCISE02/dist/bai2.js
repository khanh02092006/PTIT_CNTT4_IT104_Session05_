class Student {
    constructor(name, age, email) {
        this.name = name;
        this.age = age;
        this.email = email;
    }
}
let Students = [];
Students.push(new Student("đinh quốc khánh", 20, "dinh khanh@gmail.com"));
console.log(` tên sinh viên: ${Students[0].name}, tuổi: ${Students[0].age}, email: ${Students[0].email}`);
