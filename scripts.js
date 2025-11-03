//get main
let main = document.querySelector('main');
let addBtn = document.querySelector('.addBookBtn');
let dialog = document.querySelector('dialog');

let empty = "";



//array of book objects
let bookLibrary = [];

//book constructor
function Book(name, author, pages, read, id) {
  this.name = name;
  this.author = author;
  this.pages = pages;
  this.read = read;
  this.id = id;
}

//rng books to fill array. DELETE later
let book1 = new Book('the builder', 'bob', 22, false, crypto.randomUUID());
let book2 = new Book('the singer', 'james', 20, true, crypto.randomUUID());
let book3 = new Book('the miller', 'ralph', 21, false, crypto.randomUUID());
let book4 = new Book('the killer', 'lauren',  20, false, crypto.randomUUID());


//function to add books
function addBookToLibrary(book) {

  let random = document.createElement('div');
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
        if (book[property]){
          newDiv.textContent= `read`;
        }
        
        else{
          newDiv.textContent=`not read`;
        }

    }
  }

  
  

  
  let btn = document.createElement('button');
  random.appendChild(btn);
  btn.classList = 'removeBtn'
  btn.innerHTML = "-"
  btn.id = book.id;
  btn.addEventListener('click', removeBookFromLibrary);
  
}

//function to remove books
function removeBookFromLibrary(e) {
  console.log(bookLibrary);
  let string = e.target.id;
  let book = bookLibrary.find(e => e.id == string)
  let index = bookLibrary.indexOf(book);
  if (index > -1) {
    bookLibrary.splice(index, 1);
    main.removeChild(e.target.parentElement);
  }
  
  console.log(e.target);
  console.log(bookLibrary);
}


//push books DELETE later
bookLibrary.push(book1);
bookLibrary.push(book2);
bookLibrary.push(book3);
bookLibrary.push(book4);

bookLibrary.forEach((e) => {
  addBookToLibrary(e)
});

//function to display books on page

// bookLibrary.forEach((e)=>console.log(e.author));

// for (let i in bookLibrary){
//   console.log(bookLibrary[i])
// }

// for (let i=0;i<bookLibrary.length;i++)
// {
//   console.log(bookLibrary[i]);
// }

// console.log(bookLibrary);

//addBookToLibrary();
console.log(main);

//btn function to reveal forminter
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
    addBookToLibrary(book);
    console.log(book);
    document.querySelector("form").reset();
    dialog.close();
  }

  return 0;
}

let dialogBtn = document.querySelector("form input[type='submit']");
dialogBtn.addEventListener('click', getInputs);
console.log(dialogBtn);

