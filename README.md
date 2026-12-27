
# 🎓 Student Management System

A full-stack Student Management System developed using **Java Spring Boot, React.js, and MySQL** to simplify and manage student records through an interactive admin dashboard.

The application provides secure admin login, student record management, search, filtering, sorting, and data visualization through a clean and user-friendly interface.

## 🚀 Project Overview

The Student Management System is designed to help administrators efficiently manage student information. It combines a RESTful backend with a responsive React frontend and a MySQL database.

The backend handles business logic, data persistence, validation, and session-based admin access, while the frontend provides an interactive dashboard for managing student records.

## ✨ Key Features

### 👨‍💼 Admin Management
- Admin login and logout.
- Session-based authentication.
- Password encryption using BCrypt.
- Admin profile functionality.
- Protected student management APIs.

### 🎓 Student Management
- Add new student records.
- View all students.
- Update existing student information.
- Delete student records.
- Search students by name.
- Filter students by department.
- Sort student records by name and department.
- Pagination for student records.
- Export student data to CSV.

### 📊 Dashboard
- Interactive admin dashboard.
- Student statistics and department-wise overview.
- Data visualization using charts.
- Responsive and user-friendly interface.

### 🛡️ Backend Features
- RESTful API development.
- Input validation.
- Custom exception handling.
- Spring Data JPA and Hibernate integration.
- Unit testing using JUnit and Mockito.

## 🛠️ Technologies Used

| Category | Technologies |
|---|---|
| Backend | Java 21, Spring Boot |
| Frontend | React.js, JavaScript, HTML, CSS |
| Database | MySQL |
| ORM | Hibernate, Spring Data JPA |
| Build Tool | Maven |
| Security | Spring Security, BCrypt, HTTP Session |
| Testing | JUnit, Mockito |
| API Testing | Postman |
| Version Control | Git, GitHub |

## 🏗️ Project Architecture

```text
Student_Management_System/
│
├── src/
│   └── main/
│       ├── java/
│       │   └── com/example/StudentManagement/
│       │       ├── controller/
│       │       ├── service/
│       │       ├── repository/
│       │       ├── entity/
│       │       ├── admin/
│       │       ├── config/
│       │       └── exception/
│       │
│       └── resources/
│           └── application.properties
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── Login.jsx
│   │   └── Login.css
│   ├── package.json
│   └── vite.config.js
│
└── pom.xml
```

## 🔄 Application Workflow

1. Admin logs into the application.
2. React frontend communicates with the Spring Boot backend through REST APIs.
3. Spring Boot controllers receive incoming requests.
4. Service classes handle business logic.
5. Repository interfaces interact with MySQL using Spring Data JPA.
6. Hibernate manages database operations.
7. The backend returns responses to the React frontend.
8. The dashboard displays updated student information.

## 🔗 REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/admin/login` | Admin login |
| GET | `/admin/profile` | Get admin profile |
| POST | `/admin/logout` | Admin logout |
| POST | `/students` | Add a student |
| GET | `/students` | Get all students |
| GET | `/students/{id}` | Get student by ID |
| PUT | `/students/{id}` | Update student |
| DELETE | `/students/{id}` | Delete student |
| GET | `/students/search?name=Rahul` | Search students by name |

## ⚙️ Installation and Setup

### Prerequisites

- Java JDK 21
- MySQL Server
- Node.js and npm
- Maven
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Ramyaaaa12/Student_Management_System.git
cd Student_Management_System
```

### 2. Configure MySQL

Create the database:

```sql
CREATE DATABASE student_management;
```

Update your `application.properties` file with your MySQL username and password.

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/student_management
spring.datasource.username=YOUR_USERNAME
spring.datasource.password=YOUR_PASSWORD
```

### 3. Run the Spring Boot Backend

From the root project directory:

```bash
.\mvnw.cmd spring-boot:run
```

Backend URL:

```text
http://localhost:8081
```

### 4. Run the React Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

## 🧪 Testing

Backend APIs were tested using Postman.

Unit tests were written using JUnit and Mockito to verify application functionality and business logic.

## 🎯 Learning Outcomes

Through this project, I gained practical experience in:

- Developing REST APIs using Spring Boot.
- Implementing CRUD operations.
- Connecting Java applications with MySQL.
- Understanding layered architecture (Controller, Service, Repository).
- Integrating React with a Spring Boot backend.
- Implementing admin login and session management.
- Handling exceptions and validating user input.
- Writing unit tests using JUnit and Mockito.
- Using Git and GitHub for version control.

## 👩‍💻 About the Project

This project was developed as a hands-on learning experience to strengthen my full-stack development skills and gain practical knowledge of building and integrating frontend, backend, and database technologies.

**Developed with Java, React, Spring Boot, and MySQL.** ❤️

Jenkins automatic build testing.


