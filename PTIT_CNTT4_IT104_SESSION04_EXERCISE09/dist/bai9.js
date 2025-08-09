class Book {
    constructor(id, title, author, year) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.year = year;
    }
    getid() {
        return this.id;
    }
    gettitle() {
        return this.title;
    }
    getauthour() {
        return this.author;
    }
    getyear() {
        return this.year;
    }
    updateInfo(title, author, year) {
        this.title = title;
        this.author = author;
        this.year = year;
    }
}
class Library {
    constructor() {
        this.books = [];
    }
    addbook(book) {
        this.books.push(book);
    }
    printflist() {
        this.books.forEach((book, index) => {
            console.log(` ${index + 1} .ID:${book.getid()} - Title: ${book.gettitle()} - Author: ${book.getauthour()} - Year: ${book.getyear()}`);
        });
    }
    updatebook(id, title, author, year) {
        const book = this.books.find(b => b.getid() === id);
        if (book) {
            book.updateInfo(title, author, year);
            console.log(`Cập nhật sách ID ${id} thành công: ${book.gettitle()} - ${book.getauthour()} - ${book.getyear()}`);
        }
        else {
            console.log(` không tim thấy danh sách với ID ${id}`);
        }
    }
    searchBooksByTitle(keyword) {
        const results = this.books.filter(book => book.gettitle().toLowerCase().includes(keyword.toLowerCase()));
        if (results.length > 0) {
            console.log(` Kết quả tìm kiếm với từ khóa "${keyword}":`);
            results.forEach(book => {
                console.log(`ID: ${book.getid()} - Title: ${book.gettitle()} - Author: ${book.getauthour()} - Year: ${book.getyear()}`);
            });
        }
        else {
            console.log(` Không tìm thấy sách với từ khóa "${keyword}"`);
        }
    }
}
// --- Test ---
const book1 = new Book(1, "To Kill a Mockingbird", "Harper Lee", 1960);
const book2 = new Book(2, "1984", "George Orwell", 1949);
const book3 = new Book(3, "The Great Gatsby", "F. Scott Fitzgerald", 1925);
const book4 = new Book(4, "Lập trình hướng đối tượng", "Nguyễn Văn A", 2020);
const book5 = new Book(5, "Lập trình web", "Nguyễn Văn B", 2021);
const myLibrary = new Library();
myLibrary.addbook(book1);
myLibrary.addbook(book2);
myLibrary.addbook(book3);
myLibrary.addbook(book4);
myLibrary.addbook(book5);
myLibrary.printflist();
myLibrary.updatebook(2, "Nineteen Eighty-Four", "George Orwell", 1949);
myLibrary.updatebook(4, "Lập trình hướng đối tượng nâng cao", "Nguyễn Văn A", 2022);
myLibrary.printflist();
myLibrary.searchBooksByTitle("Great");
myLibrary.searchBooksByTitle("Lập trình");
myLibrary.searchBooksByTitle("Mockingbird");
myLibrary.searchBooksByTitle("Python");
myLibrary.searchBooksByTitle("JavaScript");
myLibrary.searchBooksByTitle("Nguyễn Văn A");
