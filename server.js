const express = require("express");

const app = express();

const studentRoutes = require("./routes/studentroutes");

// Middleware
app.use(express.json());

// Routes
app.use("/students", studentRoutes);

// Start server
app.listen(3000, () => {
  console.log("Student API running on port 3000");
});
