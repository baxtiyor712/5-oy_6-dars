const {Router} = require("express")
const { register, login } = require("../controller/reglog.ctr")



const reglog = Router()

reglog.post('/register',register)
reglog.post('/login',login)


module.exports = reglog