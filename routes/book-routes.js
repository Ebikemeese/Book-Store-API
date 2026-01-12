const express = require('express')
const { getAllBooks, getBookById, addBook, updateBook, deleteBook } = require('../controllers/book-controller')

//create express router
const router = express.Router()

//book routes
router.get('/get-books', getAllBooks)
router.get('/get-books/:id', getBookById)
router.post('/add-book', addBook)
router.put('/update-book/:id', updateBook)
router.delete('/delete-book/:id', deleteBook)

module.exports = router