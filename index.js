const express = require('express')
const cors = require('cors')
const connectDB = require('./config/db.config')
const authorRouter = require('./router/author.routes')
const bookRouter = require('./router/books.routes')
const reglog = require('./router/reglog.routes')
require('dotenv').config()

const app = express()
const PORT = process.env.PORT || 3000
app.use(cors())
app.use(express.json())

connectDB()

// ROUTER
app.use(authorRouter)
app.use(bookRouter)
app.use(reglog)

app.listen(PORT, () => {
    console.log('SERVER RUNNING AT: ' + PORT)
})