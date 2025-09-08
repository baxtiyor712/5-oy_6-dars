const mongoose = require('mongoose');

async function connectDB() {
    try {
      await mongoose.connect(process.env.MONGO_URI , {
        useNewUrlParser: true,
    }).then(() => console.log("SUCSEFULLY CONNECTED TO MONGODBB"))

    } catch (error) {
        console.log(error.message);
    }
}

module.exports = connectDB