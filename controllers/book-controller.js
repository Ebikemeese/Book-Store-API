const Book = require('../models/books')

const getAllBooks = async(req, res) => {
    try {
        const allBooks = await Book.find()
        if (allBooks?.length > 0) {
            res.status(200).json({
                data: allBooks,
                success: true,
                message: 'Books fetched successfully'
            })
        } else {
            res.status(404).json({
                success: false,
                message: 'Books not found'
            })
        }
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Something went wrong, please try again'
        })
        console.log(error)
    }
}

const getBookById = async(req, res) => {
    try {
        const bookId = req.params.id
        const bookById = await Book.findById(bookId)

        if (!bookById) {
            return res.status(404).json({
                success: false,
                message: 'Book with id not found'
            })
        } else {
            res.status(200).json({
                data: bookById,
                success: true,
                message: 'Book fetched successfully'
            })
        }
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Something went wrong, please try again'
        })
        console.log(error)
    }
}

const addBook = async(req, res) => {
    try {
        const newBookFormData = req.body
        const newlyCreatedBook = await Book.create(newBookFormData)

        if (newlyCreatedBook) {
            res.status(201).json({
                data: newlyCreatedBook,
                success: true,
                message: 'Book added successfully'
            })
        }

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Something went wrong, please try again'
        })
        console.log(error)
    }   
}

const updateBook = async(req, res) => {
    try {
        const bookId = req.params.id
        const formData = req.body
        const bookById = await Book.findByIdAndUpdate(bookId, formData, { new: true } )

        if (!bookById) {
            return res.status(404).json({
                success: false,
                message: 'Book with id not found'
            })
        } else {
            res.status(200).json({
                data: bookById,
                success: true,
                message: 'Book updated successfully'
            })
        }
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Something went wrong, please try again'
        })
        console.log(error)
    }
}

const deleteBook = async(req, res) => {
    try {
        const bookId = req.params.id
        const bookById = await Book.findByIdAndDelete(bookId)

        if (!bookById) {
            return res.status(404).json({
                success: false,
                message: 'Book with id not found'
            })
        } else {
            res.status(200).json({
                data: bookById,
                success: true,
                message: 'Book deleted successfully'
            })
        }
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Something went wrong, please try again'
        })
        console.log(error)
    }
}

module.exports = { 
    getAllBooks, 
    getBookById, 
    addBook, 
    updateBook, 
    deleteBook
}