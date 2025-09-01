class BookList{
    constructor() {
        this.books = [];
        this.favoriteBook = "";
    }
    addBook(book) {
        this.books.push(book);
    }

    setFavoriteBook(book) {
        if (this.books.includes(book)) {
            this.favoriteBook = book;
        } else {
            console.log("Book not found in the list.");
        }
    }
    getBooksList() {
        this.books.forEach(book => {
            console.log(`{ title: "${book.title}", author: "${book.author}" }`);
        });
    }
    getFavoriteBook() {
        console.log(this.favoriteBook);
    }
}