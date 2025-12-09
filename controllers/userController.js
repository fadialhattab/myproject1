
const Student = require('../models/userModel')
const Validator =require('validator')

const getUsers= async (req, res) => {
    const students = await Student.find()
    res.json(students)
}

const createUser = async (req, res) => {
    const student = new Student(req.body)
    await student.save()
    res.json(student)
}

const deleteUser =  async (req, res) => {
    await Student.findByIdAndDelete(req.params.id)
    res.json({ message: "Student deleted" })
}

const updateUser = async (req, res) => {
    const student = await Student.findByIdAndUpdate(
        req.params.id, req.body, { new: true })
    res.json(student)
}

module.exports={
    getUsers,createUser,updateUser,deleteUser
}