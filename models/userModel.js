const Mongoose = require('mongoose')


const StudentSchema = new Mongoose.Schema({
    name: String,
    email: String,
})
module.exports = Mongoose.model("Student", StudentSchema)
