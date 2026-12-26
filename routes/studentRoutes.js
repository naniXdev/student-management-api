
const express = require('express');
const router = express.Router();

const {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent
} = require('../controllers/studentController');

// GET all students
router.get('/', getAllStudents);

// GET student by ID
router.get('/:id', getStudentById);

// POST create a new student
router.post('/', createStudent);

// PUT update a student
router.put('/:id', updateStudent);

// DELETE a student
router.delete('/:id', deleteStudent);

module.exports = router;
