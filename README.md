# Backend Development – Self Learning Guide

This repository is my personal journey to learn **Backend Development** from scratch.
It includes both **theoretical concepts** and **practical implementations** using Node.js and Express.

The goal of this repository is to build a **strong backend foundation** by understanding how servers, APIs, databases, and authentication work together.

---

# 1. What is Backend Development?

Backend development refers to the **server-side part of an application**.
It is responsible for:

- Handling client requests
- Processing business logic
- Communicating with databases
- Authentication and security
- Returning responses to the client

### Frontend vs Backend

Frontend

- User Interface
- Runs in browser
- Technologies: HTML, CSS, JavaScript

Backend

- Runs on server
- Handles logic and data
- Technologies: Node.js, Express, databases

---

# 2. Backend Architecture

A typical backend system has the following components:

Client (Browser / Mobile App)

↓ HTTP Request

Server (Node.js + Express)

↓ Database Query

Database (MongoDB / SQL)

↓ Response

Client receives data (JSON)

---

# 3. Technologies Used

Node.js
JavaScript runtime used to run JavaScript on the server.

Express.js
A minimal framework used to build APIs and servers quickly.

dotenv
Used to manage environment variables.

Git
Version control system.

---

# 4. Project Setup

Clone the repository

```
git clone <repository-url>
cd backend
```

Install dependencies

```
npm install
```

Run the server

```
node server.js
```

---

# 5. Environment Variables

Environment variables store configuration like ports and secrets.

Create a `.env` file

```
PORT=8080
```

Use it in the server

```
require("dotenv").config()

const PORT = process.env.PORT
```

---

# 6. Creating a Basic Server

Example Express server

```
const express = require("express")
require("dotenv").config()

const app = express()
const PORT = process.env.PORT || 8080

app.use(express.json())

app.get("/", (req,res)=>{
    res.send("Backend server is running")
})

app.listen(PORT, ()=>{
    console.log(`Server running on port ${PORT}`)
})
```

---

# 7. Understanding APIs

API stands for **Application Programming Interface**.

It allows different software systems to communicate with each other.

Example API request

```
GET /users
POST /users
PUT /users/:id
DELETE /users/:id
```

These operations are called **CRUD operations**.

Create
Read
Update
Delete

---

# 8. HTTP Methods

GET
Retrieve data from the server.

POST
Send new data to the server.

PUT
Update existing data.

DELETE
Remove data.

Example

```
app.get("/users",(req,res)=>{
   res.json(users)
})
```

---

# 9. Middleware

Middleware functions run **between request and response**.

Examples

Logging requests

```
app.use((req,res,next)=>{
  console.log(req.method, req.url)
  next()
})
```

Parsing JSON

```
app.use(express.json())
```

---

# 10. Routing

Routes define how the server responds to client requests.

Example

```
app.get("/products",(req,res)=>{
  res.send("All products")
})
```

---

# 11. Database Basics

A backend needs a database to store data.

Common databases:

MongoDB
MySQL
PostgreSQL

Databases store data such as:

Users
Products
Orders
Messages

---

# 12. Authentication

Authentication verifies the identity of a user.

Common methods:

JWT (JSON Web Token)
Session-based authentication
OAuth

Example login flow

User logs in
Server verifies credentials
Server generates token
Client sends token with future requests

---

# 13. Error Handling

Good backend systems handle errors properly.

Example

```
app.get("/error",(req,res)=>{
   try{
      throw new Error("Something went wrong")
   }catch(err){
      res.status(500).json({error: err.message})
   }
})
```

---

# 14. Project Structure

A professional backend structure looks like:

```
backend/
│
├── controllers
├── routes
├── models
├── middleware
├── config
├── server.js
├── .env
└── package.json
```

---

# 15. Future Learning Goals

Topics to learn next:

Database integration (MongoDB)
Authentication with JWT
REST API best practices
File uploads
Error handling middleware
Security practices
Deployment

---

# 16. Why Learn Backend?

Backend developers build the **logic and systems that power applications**.

Skills gained:

API development
Database design
Authentication systems
Server architecture
Scalable application design

---

# Conclusion

This repository is part of my journey to master backend development.
By learning concepts and implementing them practically, I aim to build real-world backend systems.

Learning backend is not just about writing code but about understanding **how software systems communicate, store data, and scale**.

---

End of Backend Learning Guide
