const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();


public_users.post("/register", (req,res) => {
    const {  body: { username, password }  } = req;
    // Check if both username and password are provided
    if (username && password) {
        // Check if the user does not already exist
        if (!isValid(username)) {
            // Add the new user to the users array
            users.push({"username": username, "password": password});
            return res.status(200).json({message: "You've successfully registered as a user. Please continue to log in."});
        } else {
            return res.status(404).json({message: "The provided username already exists!"});
        }
    }
    // Return error if username or password is missing
    return res.status(404).json({message: "Registration failed. Unable to register user."});
});

// Get the book list available in the shop
public_users.get('/', async function (_req, res) {
  return Promise.resolve(res.send(JSON.stringify(books, null, 4)))
  .catch((err) => console.error("There was an error while getting all books: ", err))
  .then(res => res);
});

// Get book details based on ISBN
public_users.get('/isbn/:isbn', async function (req, res) {
  const book = Object.values(books).find((book) => book.isbn === req.params.isbn);
    return Promise.resolve(res.send(JSON.stringify(book)))
  .catch((err) => console.error("There was an error while getting book using isbn: ", err))
  .then(res => res);
 });
  
// Get book details based on author
public_users.get('/author/:author', async function (req, res) {
  const book = Object.values(books).find((book) => book.author === req.params.author);
      return Promise.resolve(res.send(JSON.stringify(book)))
  .catch((err) => console.error("There was an error while getting book using author: ", err))
  .then(res => res);
});

// Get all books based on title
public_users.get('/title/:title', async function (req, res) {
  const book = Object.values(books).find((book) => book.title === req.params.title);
return Promise.resolve(res.send(JSON.stringify(book)))
  .catch((err) => console.error("There was an error while getting book using title: ", err))
  .then(res => res);
});

//  Get book review
public_users.get('/review/:isbn',function (req, res) {
  const book = Object.values(books).find((book) => book.isbn === req.params.isbn);
  return Promise.resolve(res.send(JSON.stringify(book.reviews)))
  .catch((err) => console.error("There was an error while getting book review using isbn: ", err))
  .then(res => res);
});

module.exports.general = public_users;
