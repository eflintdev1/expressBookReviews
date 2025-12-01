const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();


public_users.post("/register", (req, res) => {
    const { body: { username, password } } = req;
    // Check if both username and password are provided
    if (username && password) {
        // Check if the user does not already exist
        if (!isValid(username)) {
            // Add the new user to the users array
            users.push({ "username": username, "password": password });
            return res.status(200).json({ message: "You've successfully registered as a user. Please continue to log in." });
        } else {
            return res.status(404).json({ message: "The provided username already exists!" });
        }
    }
    // Return error if username or password is missing
    return res.status(404).json({ message: "Registration failed. Unable to register user." });
});

// Get the book list available in the shop
public_users.get('/', async function (req, res) {
    Promise.resolve({ request: req, result: res }).then(res => {
        if (books) {
            res.result.status(200).json(books);
        } else {
            res.result.status(500).json({ message: "There was an error while getting all books."});
        }
    });
});

// Get book details based on ISBN
public_users.get('/isbn/:isbn', async function (req, res) {
    Promise.resolve({ request: req, result: res }).then(res => {
        const book = Object.values(books).find((book) => book.isbn === res.request.params.isbn);
        if (book) {
            res.result.status(200).json(book);
        } else {
            res.result.status(500).json({ message: "Requested book with ISBN was not found."});
        }
    });
});

// Get book details based on author
public_users.get('/author/:author', async function (req, res) {
    Promise.resolve({ request: req, result: res }).then(res => {
        const book = Object.values(books).find((book) => book.author === res.request.params.author);
        if (book) {
            res.result.status(200).json(book);
        } else {
            res.result.status(500).json({ message: "Requested book with provided author was not found."});
        }
    });
});

// Get all books based on title
public_users.get('/title/:title', async function (req, res) {
    Promise.resolve({ request: req, result: res }).then(res => {
        const book = Object.values(books).find((book) => book.title === res.request.params.title);
        if (book) {
            res.result.status(200).json(book);
        } else {
            res.result.status(500).json({ message: "Requested book with provided title was not found."});
        }
    });
});

//  Get book review
public_users.get('/review/:isbn', function (req, res) {
    Promise.resolve({ request: req, result: res }).then(res => {
        const book = Object.values(books).find((book) => book.isbn === req.params.isbn);
        if (book) {
            res.result.status(200).json(book.reviews);
        } else {
            res.result.status(500).json({ message: "Requested review with provided isbn was not found."});
        }
    });
});

module.exports.general = public_users;
