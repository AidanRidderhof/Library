const myLibrary = []
const container = document.querySelector(".container")

class Books {
    constructor(title, author, pages, hasRead) {
        this.title = title
        this.author = author
        this.pages = pages
        this.hasRead = hasRead
        this.ID = crypto.randomUUID()

        this.beenRead = function() {
            return this.hasRead ? "Has read" : "Not read"
        }
    }

    stateAuthor() {
        return "This book was written by " + this.author;
    }

    //Probably add these next functions to a new library class

    addBookToLibrary(title, author, pages, hasRead) {
        const book = new Book(title, author, pages, hasRead);
        myLibrary.push(book);
        return book;
    }

    selectAdd() {
        addBookCard.style.backgroundColor= "red";
    }   

    displayBooks(arr) {
        container.innerHTML=''
        for (let i = 0; i < arr.length; i++) {
            container.innerHTML+=("<div class='card' id="+ arr[i].ID + "><h3>" +arr[i].title+ "</h3><h3>" +arr[i].author+ "</h3><h3>" +arr[i].pages+ " pages</h3><h3>" +arr[i].beenRead()+ "</h3> <button data-id="+ arr[i].ID + "> remove</button></div>");
        }
        container.innerHTML+=(`<div class="card" id="add-book">
                <svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 1024 1024"><path fill="currentColor" d="M512 0C229.232 0 0 229.232 0 512c0 282.784 229.232 512 512 512c282.784 0 512-229.216 512-512C1024 229.232 794.784 0 512 0m0 961.008c-247.024 0-448-201.984-448-449.01c0-247.024 200.976-448 448-448s448 200.977 448 448s-200.976 449.01-448 449.01M736 480H544V288c0-17.664-14.336-32-32-32s-32 14.336-32 32v192H288c-17.664 0-32 14.336-32 32s14.336 32 32 32h192v192c0 17.664 14.336 32 32 32s32-14.336 32-32V544h192c17.664 0 32-14.336 32-32s-14.336-32-32-32"/></svg>
                <h2>Add Book</h3>
            </div>`);
        const addBookCard = document.getElementById('add-book');
        addBookCard.addEventListener('click', openForm);
    }

    openForm() {
        let addBookCard=document.getElementById("add-book")
        if (!addBookCard.querySelector('form')) {
            addBookCard.innerHTML=`<form id="add-book-form">
                <label for="title">Title</label>
                <input type="text" id="title">

                <label for="author">Author</label>
                <input type="text" id="author">

                <label for="pages">Pages</label>
                <input type="text" id="pages">

                <p>Have you read?</p>
                <label for="read">Yes</label>
                <input type="radio" id="read" name="has-read" value="true">
                <label for="not-read">No</label>
                <input type="radio" id="not-read" name="has-read" value="false">

                <input type="button" id="cancel" value="Cancel">
                <input type="submit" value="Submit">
            </form>`
        }
    }

}


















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

const Dune = new Books('Dune', 'Frank Herbert', '600', 'true')
myLibrary.push(Dune)

displayBooks(myLibrary)


//insert to html
function displayBooks(arr) {
    container.innerHTML=''
    for (let i = 0; i < arr.length; i++) {
        container.innerHTML+=("<div class='card' id="+ arr[i].ID + "><h3>" +arr[i].title+ "</h3><h3>" +arr[i].author+ "</h3><h3>" +arr[i].pages+ " pages</h3><h3>" +arr[i].beenRead()+ "</h3> <button data-id="+ arr[i].ID + "> remove</button></div>");
    }
    container.innerHTML+=(`<div class="card" id="add-book">
            <svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 1024 1024"><path fill="currentColor" d="M512 0C229.232 0 0 229.232 0 512c0 282.784 229.232 512 512 512c282.784 0 512-229.216 512-512C1024 229.232 794.784 0 512 0m0 961.008c-247.024 0-448-201.984-448-449.01c0-247.024 200.976-448 448-448s448 200.977 448 448s-200.976 449.01-448 449.01M736 480H544V288c0-17.664-14.336-32-32-32s-32 14.336-32 32v192H288c-17.664 0-32 14.336-32 32s14.336 32 32 32h192v192c0 17.664 14.336 32 32 32s32-14.336 32-32V544h192c17.664 0 32-14.336 32-32s-14.336-32-32-32"/></svg>
            <h2>Add Book</h3>
        </div>`);
    const addBookCard = document.getElementById('add-book');
    addBookCard.addEventListener('click', openForm);
}

function openForm() {
    let addBookCard=document.getElementById("add-book")
    if (!addBookCard.querySelector('form')) {
        addBookCard.innerHTML=`<form id="add-book-form">
            <label for="title">Title</label>
            <input type="text" id="title">

            <label for="author">Author</label>
            <input type="text" id="author">

            <label for="pages">Pages</label>
            <input type="text" id="pages">

            <p>Have you read?</p>
            <label for="read">Yes</label>
            <input type="radio" id="read" name="has-read" value="true">
            <label for="not-read">No</label>
            <input type="radio" id="not-read" name="has-read" value="false">

            <input type="button" id="cancel" value="Cancel">
            <input type="submit" value="Submit">
        </form>`
    }
}


document.addEventListener("submit", function (e) {
  if (e.target.id === "add-book-form") {
    e.preventDefault();
    const title = document.querySelector("#title").value;
    const author = document.querySelector("#author").value;
    const pages = document.querySelector("#pages").value;
    const hasRead = document.querySelector("input[name='has-read']:checked")?.value;

    const hasReadBool = hasRead === "true"

    addBookToLibrary(title, author, pages, hasReadBool);

    displayBooks(myLibrary);

    console.log({ title, author, pages, hasRead });
    return [title, author, pages, hasRead];
  }
});

container.addEventListener("click", function(e) {
    if (e.target.tagName === "BUTTON" && e.target.dataset.id) {
        const idToRemove = e.target.dataset.id;

        // Remove the book from myLibrary
        const index = myLibrary.findIndex(book => book.ID === idToRemove);
        if (index > -1) {
            myLibrary.splice(index, 1);
        }

        // Re-render books
        displayBooks(myLibrary);
    }
});

document.addEventListener("click", function(e) {
    if (e.target.id === "cancel") {
        displayBooks(myLibrary);
    }
});