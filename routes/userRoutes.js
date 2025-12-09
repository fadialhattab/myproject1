const {
    getUsers,
    updateUser,
    deleteUser,
    createUser } = require('../controllers/userController')
    const express = require('express')


const router = express.Router()

// Read (all)
router.get("/students",getUsers)

// Create
router.post("/students",createUser)

// Delete
router.delete("/students/:id",deleteUser)

// Update
router.put("/students/:id",updateUser)

module.exports= router
