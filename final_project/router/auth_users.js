const express = require('express');
const jwt = require('jsonwebtoken');
let books = require("./booksdb.js");
const regd_users = express.Router();

let users = [];

const isValid = (username) => { //returns boolean
    // Filter the users array for any user with the same username
    let userswithsamename = users.filter((user) => {
        return user.username === username;
    });
    // Return true if any user with the same username is found, otherwise false
    if (userswithsamename.length > 0) {
        return true;
    } else {
        return false;
    }
}

const authenticatedUser = (username,password) => { //returns boolean
    // Filter the users array for any user with the same username and password
    let validusers = users.filter((user) => {
        return (user.username === username && user.password === password);
    });
    // Return true if any valid user is found, otherwise false
    if (validusers.length > 0) {
        return true;
    } else {
        return false;
    }
}

// Only registered users can login
regd_users.post("/login", (req,res) => {
  const {  body: { username, password }  } = req;
    // Check if username or password is missing
    if (!username || !password) {
        return res.status(404).json({ message: "Error logging in" });
    }

    // Authenticate user
    if (authenticatedUser(username, password)) {
        // Generate JWT access token
        let accessToken = jwt.sign({
            data: password
        }, 'access', { expiresIn: 60 * 60 });

        // Store access token and username in session
        req.session.authorization = {
            accessToken, username
        }
        return res.status(200).send("User successfully logged in");
    } else {
        return res.status(208).json({ message: "Invalid Login. Check username and password" });
    }
});

// Add a book review
regd_users.put("/auth/review/:isbn", (req, res) => {
  if(req.params.isbn && req.body.review){
      const book = Object.values(books).find((book) => book.isbn === req.params.isbn);
      const review = req.body.review;
      if(book){
        const numReviews = Object.keys(book.reviews).length + 1;
        book.reviews[numReviews] = review ;
        return res.status(200).json({ message: `The review was added successfully for ${book.title}`});
      } else {
        return res.status(400).json({ message: "Could not find the a title for the provided isbn."});
      }
  }
  return res.status(400).json({ message: "Bad request."});
});

// Add a book review
regd_users.delete("/auth/review/:isbn", (req, res) => {
  if(req.params.isbn){
      const book = Object.values(books).find((book) => book.isbn === req.params.isbn);
      if(book){
        book.reviews = {};
        return res.status(200).json({ message: `The reviews were cleared for ${book.title}`});
      } else {
        return res.status(400).json({ message: "Could not find the a title for the provided isbn."});
      }
  }
  return res.status(400).json({ message: "Bad request."});
});


module.exports.authenticated = regd_users;
module.exports.isValid = isValid;
module.exports.users = users;
