const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();


public_users.post("/register", (req,res) => {
  const username = req.body.username;
  const password = req.body.password;

  if (username && password) {
    if (!isValid(username)) {
      users.push({"username": username, "password": password});
      return res.status(200).json({ message: "User successfully registered. You may now login!" });
    } else {
        return res.status(404).json({ message: "User already exists!" });
    }
  }
  return res.status(404).json({message: "Unable to register user."});
});

// Get the book list available in the shop
public_users.get('/', async function (req, res) {
  // GET request to retrieve all books
  try {
    const getBooks = () => {
        return new Promise((resolve, reject) => {
            if (books) {
                resolve(books);
            } else {
                reject(new Error("Book list unavailable."));
            }
        });
    };

    const bookList = await getBooks();

    return res.send(JSON.stringify(bookList, null, 4) + '\n');
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }

});

// Get book details based on ISBN
public_users.get('/isbn/:isbn', async function (req, res) {
  const isbn = req.params.isbn;

  try {
    const getBookByISBN = (bookISBN) => {
      return new Promise((resolve, reject) => {
        const book = books[bookISBN];
        if (book) {
          resolve(book);
        } else {
          reject(new Error(`Book with ISBN #${bookISBN} not found.`));
        }
      });
    };

    const book = await getBookByISBN(isbn);
    return res.send(JSON.stringify(book, null, 4) + '\n');
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
 });
  
// Get book details based on author
public_users.get('/author/:author', async function (req, res) {
  const author = req.params.author;

  try {
    const getBooksByAuthor = (authorName) => {
      return new Promise((resolve, reject) => {
        const matchedBooks = {};

        for (let key in books) {
          if (books[key]["author"].toLowerCase() === author.toLowerCase()) {
            matchedBooks[key] = books[key];
          }
        }

        if (Object.keys(matchedBooks).length > 0) {
          resolve(matchedBooks);
        } else {
            reject(new Error(`Book authored by ${authorName} not found.`))
        }
      });
    };

    const matchedBooks = await getBooksByAuthor(author);
    return res.send(JSON.stringify(matchedBooks, null, 4) + "\n");
  } catch (err) {
    res.status(404).send(`${err.message}\n`);
  }
});

// Get all books based on title
public_users.get('/title/:title', async function (req, res) {
  const title = req.params.title;

  try {
    const getBooksByTitle = (bookTitle) => {
      return new Promise((resolve, reject) => {
        const matchedBooks = {};
        
        for (let key in books) {
          if (books[key]["title"].toLowerCase() === title.toLowerCase()) {
            matchedBooks[key] = books[key];
          }
        }

        if (Object.keys(matchedBooks).length > 0) {
          resolve(matchedBooks);
        } else {
            reject(new Error(`Book titled ${bookTitle} not found.`));
        }
      });
    };

    const matchedBooks = await getBooksByTitle(title);
    return res.send(JSON.stringify(matchedBooks, null, 4) + '\n');
  } catch (err) {
    res.status(404).send(`${err.message}`);
  }
});

//  Get book review
public_users.get('/review/:isbn',function (req, res) {
  const isbn = req.params.isbn;
  const book = books[isbn];

  if (book) {
    return res.send(JSON.stringify(book["reviews"], null, 4) + '\n');
  } else {
    return res.send(`Book with ISBN #${isbn} not found!\n`);
  }
});

module.exports.general = public_users;
