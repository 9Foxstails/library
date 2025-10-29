//get main
let main=document.querySelector('main');
let addBtn=document.querySelector('.addBookBtn');
let dialog=document.querySelector('dialog');



//array of book objects
let bookLibrary=[];

//book constructor
function Book(author, name, pages, read, id){
  this.author=author;
  this.name=name;
  this.pages=pages;
  this.read=read;
  this.id=id;
}

//rng books to fill array. DELETE later
let book1=new Book('bob','the builder', 20, false, crypto.randomUUID());
let book2=new Book('james','the singer', 20, false, crypto.randomUUID());
let book3=new Book('ralph','the miller', 20, false, crypto.randomUUID());
let book4=new Book('lauren','the killer', 20, false, crypto.randomUUID());

//function to add books
function addBookToLibrary(){

  newBook=new Book();
  bookLibrary.forEach((e)=>{
    let random=document.createElement('div');
    random.classList='child';
    random.textContent=`${e.author}`;
    main.appendChild(random);
  });
}



//push books DELETE later
bookLibrary.push(book1);
bookLibrary.push(book2);
bookLibrary.push(book3);
bookLibrary.push(book4);
bookLibrary.push(book1);
bookLibrary.push(book2);
bookLibrary.push(book3);
bookLibrary.push(book4);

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

addBookToLibrary();
console.log(main);

//btn function to reveal form
function formReveal(){
  dialog.showModal();
}

addBtn.addEventListener('click', formReveal);
//

console.log(addBtn)