const express = require("express");

const router = express.Router();

const studentController = require("../controller/studentscontroller");

router.get("/", studentController.getStudents);

router.get("/:id", studentController.getStudentById);

router.post("/", studentController.addStudent);

router.put("/:id", studentController.updateStudent);

module.exports = router;
