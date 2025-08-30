const myLibrary = []

function Book(title, author, pages, hasRead) {
    if (!new.target) {
    throw Error("You must use the 'new' operator to call the constructor");
}
    this.title=title;
    this.author=author;
    this.pages=pages;
    this.hasRead=hasRead;
    this.ID=crypto.randomUUID()

    this.info = function() {
        return this.title + " by " + this.author + ", " + this.pages + " pages ," + (this.hasRead ? " has been read" : " not read yet");
    }
    this.beenRead = function() {
        return this.hasRead ? "Has read" : "Not read"
    }
}

Book.prototype.stateAuthor = function() {
    return "This book was written by" + this.author
}

function addBookToLibrary(title, author, pages, hasRead) {
  const book = new Book(title, author, pages, hasRead);
  myLibrary.push(book);
  return book;
}

//insert to html
function displayBooks(arr) {
    for (let i = 0; i < arr.length; i++) {
        document.getElementsByClassName("container").insertHTML("<div class='card'><h3>" +arr.title+ "</h3><h3>" +arr.author+ "</h3><h3>" +arr.pages+ " pages</h3><h3>" +arr.beenRead()+ "</h3></div>");
    }
}

