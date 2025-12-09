const express = require('express')
const Mongoose = require('mongoose')
const cors = require('cors')
const userRoutes= require('./routes/userRoutes')
const app = express()
app.use(cors());


app.use(express.json());
app.use('/user', userRoutes)


const connectDB = async () => {
    await Mongoose.connect("mongodb+srv://fadi:123@cluster0.rjn3qoc.mongodb.net/mylab")
    console.log("Database Connected")
}




app.listen(5000, () => {
    connectDB()
    console.log("server is running")
}
)


