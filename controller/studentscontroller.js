const Student = require("../models/studentmodels");

// Get all students
const getStudents = (req, res) => {
  const students = Student.getAllStudents();

  res.status(200).json({
    success: true,
    data: students,
  });
};

// Get student by ID
const getStudentById = (req, res) => {
  const id = Number(req.params.id);

  const student = Student.getStudentById(id);

  if (!student) {
    return res.status(404).json({
      success: false,
      message: "Student not found",
    });
  }

  res.status(200).json({
    success: true,
    data: student,
  });
};

// Add Student

const addStudent = (req, res) => {
  const { name, department, year } = req.body;
  if (!name || !department || !year) {
    return res.status(400).json({
      success: false,
      message: "Name ,Department, Year are required",
    });
  }
  const newStudent = Student.addStudent({
    name,
    department,
    year,
  });
  res.status(201).json({
    success: true,
    data: newStudent,
  });
};

//update student details

const updateStudent = (req, res) => {
  const id = Number(req.params.id);
  const { name, department, year } = req.body;

  if (!name || !department || !year) {
    return res.status(400).json({
      success: false,
      message: "Name, department and year are required",
    });
  }

  const updatedStudent = Student.updateStudent(id, {
    name,
    department,
    year: Number(year),
  });

  if (!updatedStudent) {
    return res.status(404).json({
      success: false,
      message: "Student not found",
    });
  }

  res.status(200).json({
    success: true,
    message: "Student updated successfully",
    data: updatedStudent,
  });
};
module.exports = {
  getStudents,
  getStudentById,
  addStudent,
  updateStudent,
};
