class Book {
    private id: number;
    private title: string;
    private author: string;
    constructor(id: number, title: string, author: string) {
        this.id = id;
        this.title = title;
        this.author = author;
    }
    public getId(): number {
        return this.id;
    }
    public getTitle(): string {
        return this.title;
    }
    public getAuthor(): string {
        return this.author;
    }
    public updateìno(title: string, author: string): void {
        this.title = title;
        this.author = author;
    }

}
class Library {
    private books: Book[] = [];
    constructor() {
        this.books = [];
    }
    public addboook(book: Book): void {
        this.books.push(book);
    }
    public print_list(): void {
        console.log(" danh sach trong thu vien:");
        this.books.forEach((book, index) => {
            console.log(`${index + 1}.ID :${book.getId()} - Title: ${book.getTitle()} - Author: ${book.getAuthor()}`);
        })

    }
    public updatebook(id: number, title: string, author: string): void {
        const book = this.books.find(b => b.getId() === id);
        if (book) {
            book.updateìno(title, author);
            console.log(`Cập nhật sách ID ${id} thành công: ${book.getTitle()} - ${book.getAuthor()}`);
        } else {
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

