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
    public updateInfo(title: string, author: string): void {
        this.title = title;
        this.author = author;
    }
}

class Library {
    private books: Book[] = [];

    public addBook(book: Book): void {
        this.books.push(book);
    }

    public printList(): void {
        console.log("Danh sách trong thư viện:");
        this.books.forEach((book, index) => {
            console.log(`${index + 1}. ID: ${book.getId()} - Title: ${book.getTitle()} - Author: ${book.getAuthor()}`);
        });
    }

    public updateBook(id: number, title: string, author: string): void {
        const book = this.books.find(b => b.getId() === id);
        if (book) {
            book.updateInfo(title, author);
            console.log(`✅ Cập nhật sách ID ${id} thành công: ${book.getTitle()} - ${book.getAuthor()}`);
        } else {
            console.log(`❌ Không tìm thấy sách với ID ${id}`);
        }
    }

    public searchBooksByTitle(keyword: string): void {
        const results = this.books.filter(book =>
            book.getTitle().toLowerCase().includes(keyword.toLowerCase())
        );

        if (results.length > 0) {
            console.log(`🔍 Kết quả tìm kiếm với từ khóa "${keyword}":`);
            results.forEach(book => {
                console.log(`ID: ${book.getId()} - Title: ${book.getTitle()} - Author: ${book.getAuthor()}`);
            });
        } else {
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
