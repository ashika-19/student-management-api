let students = [
  { id: 1, name: "Ashika", department: "CSE", year: 3 },
  { id: 2, name: "Priya", department: "IT", year: 3 },
  { id: 3, name: "Rahul", department: "ECE", year: 2 },
];

// Get all students
const getAllStudents = () => {
  return students;
};

// Get student by ID
const getStudentById = (id) => {
  return students.find((student) => student.id === id);
};

const addStudent = (studentData) => {
  const newStudent = {
    id: Math.max(0, ...students.map((student) => student.id)),
    ...studentData,
  };
  students.push(newStudent);
  return newStudent;
};

const updateStudent = (id, updatedData) => {
  const student = students.find((stu) => stu.id === id);
  if (!student) {
    return null;
  }
  Object.assign(student, updatedData);
  return student;
};
module.exports = {
  getAllStudents,
  getStudentById,
  addStudent,
  updateStudent,
};
