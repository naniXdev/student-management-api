
let students = [
  {
    id: 1,
    name: "Abebe Kebede",
    email: "abebe@gmail.com",
    age: 21,
    course: "Software Engineering"
  },
  {
    id: 2,
    name: "Sara Ahmed",
    email: "sara@gmail.com",
    age: 22,
    course: "Computer Science"
  },
  {
    id: 3,
    name: "Dawit Tadesse",
    email: "dawit@gmail.com",
    age: 20,
    course: "Information Technology"
  }
];

// Get all students
const getAllStudents = (req, res) => {
  res.status(200).json({
    success: true,
    message: "Students retrieved successfully",
    data: students
  });
};

// Get student by ID
const getStudentById = (req, res) => {
  const id = parseInt(req.params.id);

  const student = students.find(s => s.id === id);

  if (!student) {
    return res.status(404).json({
      success: false,
      message: "Student not found"
    });
  }

  res.status(200).json({
    success: true,
    message: "Student retrieved successfully",
    data: student
  });
};

// Create a new student
const createStudent = (req, res) => {
  const { name, email, age, course } = req.body;

  if (!name || !email || !age || !course) {
    return res.status(400).json({
      success: false,
      message: "Please provide all student details"
    });
  }

  const newStudent = {
    id: students.length + 1,
    name,
    email,
    age,
    course
  };

  students.push(newStudent);

  res.status(201).json({
    success: true,
    message: "Student created successfully",
    data: newStudent
  });
};

// Update a student
const updateStudent = (req, res) => {
  const id = parseInt(req.params.id);

  const student = students.find(s => s.id === id);

  if (!student) {
    return res.status(404).json({
      success: false,
      message: "Student not found"
    });
  }

  const { name, email, age, course } = req.body;

  student.name = name || student.name;
  student.email = email || student.email;
  student.age = age || student.age;
  student.course = course || student.course;

  res.status(200).json({
    success: true,
    message: "Student updated successfully",
    data: student
  });
};

// Delete a student
const deleteStudent = (req, res) => {
  const id = parseInt(req.params.id);

  const student = students.find(s => s.id === id);

  if (!student) {
    return res.status(404).json({
      success: false,
      message: "Student not found"
    });
  }

  students = students.filter(s => s.id !== id);

  res.status(200).json({
    success: true,
    message: "Student deleted successfully",
    data: student
  });
};

// Export all controller functions
module.exports = {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent
};
