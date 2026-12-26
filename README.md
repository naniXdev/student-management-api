
# Student Management API

A simple REST API built with Node.js and Express.js to manage student records. It supports creating, reading, updating, and deleting student information.

## Features

- Get all students
- Get a student by ID
- Add a new student
- Update student information
- Delete a student
- Handle errors when a student is not found
- Return appropriate HTTP status codes

## Technologies Used

- Node.js
- Express.js
- JavaScript
- Thunder Client (for API testing)

## Project Structure

```text
student-management-api/
│
├── controllers/
│   └── studentController.js
│
├── routes/
│   └── studentRoutes.js
│
├── node_modules/
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## Installation and Setup

1. Clone the repository:

```bash
git clone https://github.com/naniXdev/student-management-api.git
```

2. Navigate to the project folder:

```bash
cd student-management-api
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

The server will run at:

```text
http://localhost:3000
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/students | Get all students |
| GET | /api/students/:id | Get a student by ID |
| POST | /api/students | Add a new student |
| PUT | /api/students/:id | Update a student |
| DELETE | /api/students/:id | Delete a student |

## Example: Add a Student

Send a POST request to:

```text
http://localhost:3000/api/students
```

Request body:

```json
{
  "name": "Nani",
  "email": "nani@gmail.com",
  "age": 21,
  "course": "Software Engineering"
}
```

## HTTP Status Codes

- 200 — Successful request
- 201 — Student created successfully
- 400 — Bad request or missing information
- 404 — Student not found

## Data Storage

Student records are stored in an in-memory JavaScript array. Data resets when the server restarts.

## Author

Ruhama

GitHub: https://github.com/naniXdev
