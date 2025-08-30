function Book(title, author, pages, hasRead) {
    if (!new.target) {
    throw Error("You must use the 'new' operator to call the constructor");
}
    this.title=title;
    this.author=author;
    this.pages=pages;
    this.hasRead=hasRead;

    this.info = function() {
        return this.title + " by " + this.author + ", " + this.pages + " pages ,"(this.hasRead ? " has been read" : " not read yet");
    }
}

Book.prototypen.stateAuthor = function() {
    return "This book was written by" + this.author
}