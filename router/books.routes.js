const {Router} = require("express")
const { getAllBooks, getOneBook, addBook, updateBook, deleteBook } = require("../controller/books.ctr")

const bookRouter = Router()

bookRouter.get("/get_all_books", getAllBooks)
bookRouter.get("/get_one_book/:id", getOneBook)
bookRouter.get("/add_book", addBook)
bookRouter.get("/update_book/:id", updateBook)
bookRouter.get("/get_one_book/:id", deleteBook)


module.exports = bookRouter