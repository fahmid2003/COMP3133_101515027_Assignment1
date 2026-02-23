# COMP3133 – Assignment 1  
## Employee Management System (GraphQL Backend)

### Student Name: Al Shahriar Fahmid  
### Student ID: 101515027  
### Course: COMP 3133 – Full Stack Development II  

---

## 📌 Project Overview

This project is an Employee Management System backend application developed using:

- Node.js
- Express.js
- GraphQL (Apollo Server)
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt (Password Hashing)

The application allows user authentication and complete employee management operations through GraphQL APIs.

---

## 🚀 Features

### User APIs
- Signup
- Login (JWT token generation)

### Employee APIs
- Add Employee
- Get All Employees
- Search Employee by ID
- Search Employee by Designation or Department
- Update Employee
- Delete Employee

All API responses are returned in JSON format.

---

## 🗄 Database

Database Name:

comp3133_studentid_assignment1

Collections:

- users
- employees

---

## 🔐 Authentication

- Passwords are hashed using bcrypt
- JWT token is generated upon login
- Sensitive data like passwords are never returned in API responses

