class Book {
    private title: string;
    private author: string;
    constructor(title: string, author: string) {
        this.title = title;
        this.author = author;
    }
    // lay thong tin sach
    public getTitle(): string {
        return this.title;
    }
    public getAuthor(): string {
        return this.author;
    }


}
class Library {
    private books: Book[] = [];
    constructor() {
        this.books = [];
    }
    public addbook(book: Book): void {
        this.books.push(book);
    }
    public printlist(): void {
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