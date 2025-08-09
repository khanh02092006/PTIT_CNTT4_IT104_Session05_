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
    updateInfo(title, author) {
        this.title = title;
        this.author = author;
    }
}
class Library {
    constructor() {
        this.books = [];
    }
    addBook(book) {
        this.books.push(book);
    }
    printList() {
        console.log("Danh sách trong thư viện:");
        this.books.forEach((book, index) => {
            console.log(`${index + 1}. ID: ${book.getId()} - Title: ${book.getTitle()} - Author: ${book.getAuthor()}`);
        });
    }
    updateBook(id, title, author) {
        const book = this.books.find(b => b.getId() === id);
        if (book) {
            book.updateInfo(title, author);
            console.log(`✅ Cập nhật sách ID ${id} thành công: ${book.getTitle()} - ${book.getAuthor()}`);
        }
        else {
            console.log(`❌ Không tìm thấy sách với ID ${id}`);
        }
    }
    searchBooksByTitle(keyword) {
        const results = this.books.filter(book => book.getTitle().toLowerCase().includes(keyword.toLowerCase()));
        if (results.length > 0) {
            console.log(`🔍 Kết quả tìm kiếm với từ khóa "${keyword}":`);
            results.forEach(book => {
                console.log(`ID: ${book.getId()} - Title: ${book.getTitle()} - Author: ${book.getAuthor()}`);
            });
        }
        else {
            console.log(`❌ Không tìm thấy sách nào với từ khóa "${keyword}".`);
        }
    }
}
const book1 = new Book(1, "To Kill a Mockingbird", "Harper Lee");
const book2 = new Book(2, "1984", "George Orwell");
const book3 = new Book(3, "The Great Gatsby", "F. Scott Fitzgerald");
const book4 = new Book(4, "Great Expectations", "Charles Dickens");
const book5 = new Book(5, "Mockingbird Songs", "R.J. Ellory");
const myLibrary = new Library();
myLibrary.addBook(book1);
myLibrary.addBook(book2);
myLibrary.addBook(book3);
myLibrary.addBook(book4);
myLibrary.addBook(book5);
myLibrary.printList();
myLibrary.searchBooksByTitle("Great");
myLibrary.searchBooksByTitle("Mockingbird");
