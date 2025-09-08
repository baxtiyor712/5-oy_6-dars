const {Router} = require("express")
const { getAllAuthors, getOneAuthor, addAuthor, updateAuthor, deleteAuthor } = require("../controller/author.ctr")


const authorRouter = Router()

authorRouter.get("/get_all_authors", getAllAuthors)
authorRouter.get("/get_one_author/:id", getOneAuthor)
authorRouter.get("/add_author", addAuthor)
authorRouter.get("/update_author/:id", updateAuthor)
authorRouter.get("/delete_author/:id", deleteAuthor)


module.exports = authorRouter