const myLibrary = []
const container = document.querySelector(".container")
const addBookCard = document.getElementById('add-book')

function Book(title, author, pages, hasRead) {
    if (!new.target) {
    throw Error("You must use the 'new' operator to call the constructor");
}
    this.title=title;
    this.author=author;
    this.pages=pages;
    this.hasRead=hasRead;
    this.ID=crypto.randomUUID()

    this.beenRead = function() {
        return this.hasRead ? "Has read" : "Not read"
    }
}

Book.prototype.stateAuthor = function() {
    return "This book was written by " + this.author
}

function addBookToLibrary(title, author, pages, hasRead) {
  const book = new Book(title, author, pages, hasRead);
  myLibrary.push(book);
  return book;
}

function selectAdd() {
    addBookCard.style.backgroundColor= "red"
}


//insert to html
function displayBooks(arr) {
    for (let i = 0; i < arr.length; i++) {
        container.innerHTML+=("<div class='card'><h3>" +arr[i].title+ "</h3><h3>" +arr[i].author+ "</h3><h3>" +arr[i].pages+ " pages</h3><h3>" +arr[i].beenRead()+ "</h3></div>");
    }
}

addBookCard.addEventListener('click', function() {
    addBookCard.style.backgroundColor = "red"
});