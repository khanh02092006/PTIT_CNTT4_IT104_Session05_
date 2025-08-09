class Book {
    constructor(id, title, author) {
        this.id = id;
        this.title = title;
        this.author = author;
    }
    getId() {
        return this.id;
    }
    getTitle() {
        return this.title;
    }
    getAuthor() {
        return this.author;
    }
    updateìno(title, author) {
        this.title = title;
        this.author = author;
    }
}
class Library {
    constructor() {
        this.books = [];
        this.books = [];
    }
    addboook(book) {
        this.books.push(book);
    }
    print_list() {
        console.log(" danh sach trong thu vien:");
        this.books.forEach((book, index) => {
            console.log(`${index + 1}.ID :${book.getId()} - Title: ${book.getTitle()} - Author: ${book.getAuthor()}`);
        });
    }
    updatebook(id, title, author) {
        const book = this.books.find(b => b.getId() === id);
        if (book) {
            book.updateìno(title, author);
            console.log(`Cập nhật sách ID ${id} thành công: ${book.getTitle()} - ${book.getAuthor()}`);
        }
        else {
            console.log(`Không tìm thấy sách với ID ${id}`);
        }
    }
}
const book1 = new Book(1, "To Kill a Mockingbird", "Harper Lee");
const book2 = new Book(2, "1984", "George Orwell");
const book3 = new Book(3, "The Great Gatsby", "F. Scott Fitzgerald");
const myLibrary = new Library();
myLibrary.addboook(book1);
myLibrary.addboook(book2);
myLibrary.addboook(book3);
myLibrary.print_list();
myLibrary.updatebook(2, "Nineteen Eighty-Four", "George Orwell");
myLibrary.print_list();
