class Book {
    constructor(title, author) {
        this.title = title;
        this.author = author;
    }
    // lay thong tin sach
    getTitle() {
        return this.title;
    }
    getAuthor() {
        return this.author;
    }
}
class Library {
    constructor() {
        this.books = [];
        this.books = [];
    }
    addbook(book) {
        this.books.push(book);
    }
    printlist() {
        console.log("Danh sách sách trong thư viện:");
        this.books.forEach((book, index) => {
            console.log(`${index + 1}. ${book.getTitle()} - ${book.getAuthor()}`);
        });
    }
}
const book1 = new Book("To Kill a Mockingbird", "Harper Lee");
const book2 = new Book("1984", "George Orwell");
const book3 = new Book("The Great Gatsby", "F. Scott Fitzgerald");
const book4 = new Book(" lạp trình reative", "Nguyễn Văn A");
const book5 = new Book("Lập trình hướng đối tượng", "Nguyễn Văn B");
console.log("Thông tin sách 1:", book1.getTitle(), "-", book1.getAuthor());
const library = new Library();
library.addbook(book1);
library.addbook(book2);
library.addbook(book3);
library.addbook(book4);
library.addbook(book5);
library.printlist();
