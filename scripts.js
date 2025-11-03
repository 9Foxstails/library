//get main
let main = document.querySelector('main');
let addBtn = document.querySelector('.addBookBtn');
let dialog = document.querySelector('dialog');



//array of book objects
let bookLibrary = [];

//book constructor
function Book(name, author, pages, read, id) {
  this.name = name;
  this.author = author;
  this.pages = pages;
  this.read = read;
  this.id = id;
  this.toggleRead=function(e){
    if(read){
      read=false;
      e.target.innerHTML=`not read`
    }
    else{
      read=true;
      e.target.innerHTML=`read`
    }
  };
}

//rng books to fill array. DELETE later
let book1 = new Book('For Whom the Bell Tolls', 'Ernest Hemingway', 471, false, crypto.randomUUID());
let book2 = new Book('The Call of the Wild', 'Jack London', 	232, true, crypto.randomUUID());
let book3 = new Book('Four Quartets', 'T.S. Eliot', 40, false, crypto.randomUUID());
let book4 = new Book('East of Eden', 'John Steinbeck',  640, false, crypto.randomUUID());


//function to show books
function displayBook(book) {
  let id=book.id
  
   if(document.getElementById(id)){
    return 0;
   }
  
  let random = document.createElement('div');
  let btn = document.createElement('button');
  main.appendChild(random);
  random.classList = 'child';

  for(property in book){

    let newDiv=document.createElement('div')
    random.appendChild(newDiv);

    switch (property){
      case "name":
        newDiv.textContent = `${book.name}`;
        break;
      case "author":
        newDiv.textContent = `by ${book.author}`;
        break;
      case "pages":
        newDiv.textContent= `${book.pages} pages`;
        break;
      case "read":
        newDiv.classList = `readBtn`;
        newDiv.addEventListener(`click`, book.toggleRead);
        if (book[property]){
          newDiv.textContent= `read`;
        }
        else{
          newDiv.textContent=`not read`;
        }
    }
  }
  random.appendChild(btn);
  btn.classList = 'removeBtn'
  btn.innerHTML = "-"
  btn.id = book.id;
  btn.addEventListener('click', removeBookFromLibrary);
  console.log(document.getElementById(btn.id));
  
}

//function to remove books
function removeBookFromLibrary(e) {
  let string = e.target.id;
  let book = bookLibrary.find(e => e.id == string)
  let index = bookLibrary.indexOf(book);

  if (index > -1) {
    bookLibrary.splice(index, 1);
    main.removeChild(e.target.parentElement);
  }
  console.log(bookLibrary)
}


//push books DELETE later
bookLibrary.push(book1);
bookLibrary.push(book2);
bookLibrary.push(book3);
bookLibrary.push(book4);


bookLibrary.forEach((e) => {
  displayBook(e)
});

//btn function to reveal form
function formReveal() {
  dialog.showModal();
}

addBtn.addEventListener('click', formReveal);

//function to get inputs about books
function getInputs() {
  let name = document.querySelector("form input[id='name']");
  let author = document.querySelector("form input[id='author']");
  let pages = document.querySelector("form input[id='pages']");
  let read = document.querySelector("form input[id='read']");

  if (author.checkValidity() && name.checkValidity() && pages.checkValidity()) {
    let book = new Book(name.value, author.value, pages.value, read.value, crypto.randomUUID());
    bookLibrary.push(book);
    console.log(book.author)
    document.querySelector("form").reset();
    dialog.close();
    bookLibrary.forEach((e) => {
    displayBook(e)});
  }

  console.log(bookLibrary);
  return 0;
}

let dialogBtn = document.querySelector("form input[type='submit']");
dialogBtn.addEventListener('click', getInputs);
console.log(dialogBtn);

