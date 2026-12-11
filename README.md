# Student Management API

A RESTful Student Management API built using **Node.js and Express.js**, following the **MVC (Model–View–Controller) architecture**.

This project is part of my backend development learning journey, where I am building REST APIs and practising backend concepts through a practical project.

## Tech Stack

- Node.js
- Express.js
- JavaScript
- Postman (API testing)
- Git & GitHub

## Project Structure

```text
student-management-api/
│
├── controllers/
│   └── studentController.js
│
├── models/
│   └── studentModel.js
│
├── routes/
│   └── studentRoutes.js
│
├── middleware/
│
├── server.js
├── package.json
├── package-lock.json
└── .gitignore
```

## Features

- Retrieve all students
- Retrieve a student by ID
- Create a new student
- MVC-based project organization
- Express routing and JSON request handling

### Upcoming Features

- Update a complete student record (PUT)
- Partially update a student record (PATCH)
- Delete a student (DELETE)
- Search students by department
- Centralized error handling and validation

## API Endpoints

Base URL: `http://localhost:3000`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/students` | Get all students |
| GET | `/students/:id` | Get student by ID |
| POST | `/students` | Create a student |
| PUT | `/students/:id` | Update a student |
| PATCH | `/students/:id` | Partially update a student |
| DELETE | `/students/:id` | Delete a student |

*PUT, PATCH and DELETE are planned/in progress.*

## Installation and Setup

1. Clone the repository:

```bash
git clone YOUR_REPOSITORY_URL
```

2. Navigate to the project folder:

```bash
cd student-management-api
```

3. Install dependencies:

```bash
npm install
```

4. Start the server:

```bash
node server.js
```

The API will run at:

`http://localhost:3000`

## Sample Student Data

```json
{
  "id": 1,
  "name": "Ashika",
  "department": "CSE",
  "year": 3
}
```

## Architecture

This project follows MVC architecture:

- **Model:** Manages student data and data operations.
- **Controller:** Handles incoming requests and prepares responses.
- **Routes:** Defines API endpoints and connects them to controllers.
- **Server:** Initializes Express and registers middleware and routes.

## Current Storage

Student records are currently stored in an in-memory JavaScript array for learning purposes. Data resets when the server restarts.

Database integration will be added in a future enhancement.

## Learning Objectives

- Understanding Node.js and Express.js
- Building RESTful APIs
- Implementing CRUD operations
- Understanding MVC architecture
- Handling HTTP requests and responses
- Testing APIs using Postman

---

**Status:** In Progress 🚧

**Author:** Ashika
