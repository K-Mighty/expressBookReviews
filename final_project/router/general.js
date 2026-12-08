const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();


public_users.post("/register", (req,res) => {
  //Write your code here
  return res.status(300).json({message: "Yet to be implemented"});
});

// Get the book list available in the shop
public_users.get('/',function (req, res) {
  // GET request to retrieve all books
  return res.send(JSON.stringify(books, null, 4) + '\n');
});

// Get book details based on ISBN
public_users.get('/isbn/:isbn',function (req, res) {
  const isbn = req.params.isbn;
  return res.send(books[isbn] + '\n');
 });
  
// Get book details based on author
public_users.get('/author/:author',function (req, res) {
  const author = req.params.author;
  let matchedBooks = {};

  for (let book in books) {
    if (books[book]["author"].toLowerCase() === author.toLowerCase()) {
        matchedBooks[book] = books[book];
    }
  }

  if (matchedBooks.length > 0) {
    return res.send(JSON.stringify(matchedBooks, null, 4) + "\n");
  } else {
    return res.send(`Book authored by ${author} not found.\n`);
  }
});

// Get all books based on title
public_users.get('/title/:title',function (req, res) {
  const title = req.params.title;
  let matchedBooks = {}

  for (let key in books) {
    if (books[key]["title"].toLowerCase() === title.toLowerCase()) {
      matchedBooks[key] = books[key];
    }
  }

  if (matchedBooks.length > 0) {
    return res.send(JSON.stringify(matchedBooks, null, 4) + '\n');
  } else {
    return res.send(`Unable to locate book with title: ${title}.\n`);
  }
});

//  Get book review
public_users.get('/review/:isbn',function (req, res) {
  //Write your code here
  return res.status(300).json({message: "Yet to be implemented"});
});

module.exports.general = public_users;
