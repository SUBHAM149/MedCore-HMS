# 🏥 MedCore HMS

### Intelligent Healthcare. Seamless Management. Better Patient Care.

![Java](https://img.shields.io/badge/Java-21-orange?style=for-the-badge&logo=openjdk)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-3.5.4-6DB33F?style=for-the-badge&logo=springboot)
![React](https://img.shields.io/badge/React-Vite-61DAFB?style=for-the-badge&logo=react)
![MySQL](https://img.shields.io/badge/MySQL-Database-4479A1?style=for-the-badge&logo=mysql)

**A Modern Full-Stack Hospital Management System**

---

## 🌟 Project Overview

MedCore HMS is a full-stack Hospital Management System developed using Java Spring Boot, React.js, and MySQL.

It provides a centralized platform for managing hospital operations, patient records, medical staff, appointments, billing, prescriptions, inventory, and analytics.

## ✨ Key Features

- 🔐 JWT Authentication and Role-Based Access
- 👥 Patient Management
- 👨‍⚕️ Doctor Management
- 🩺 Nurse Management
- 🧑‍💼 Receptionist Management
- 📅 Appointment Management
- 💳 Billing and Payment Management
- 📋 Medical Records
- 💊 Prescription and Medicine Management
- 📦 Inventory Management
- 🛏️ Hospital Room Management
- 🔔 Notifications
- 📜 Audit Logs
- 📈 Analytics Dashboard
- 📑 Reports

## 🛠️ Technology Stack

**Backend:** Java 21, Spring Boot 3.5.4, Spring Security, Spring Data JPA, Hibernate, JWT, Maven.

**Frontend:** React.js, Vite, JavaScript, HTML5, CSS3, Bootstrap, Axios, React Router DOM, Recharts, jsPDF.

**Database:** MySQL.

**API Documentation:** Swagger / OpenAPI.

## 🏗️ Application Architecture

```text
Users
  |
  v
React.js Frontend (Vite)
  |
  | REST API Requests
  v
Spring Boot Backend
  |
  | JPA / Hibernate
  v
MySQL Database
```

## 📁 Project Structure

```text
MedCore-HMS/
│
├── Backend/
│   ├── src/
│   │   └── main/
│   ├── .mvn/
│   ├── pom.xml
│   ├── mvnw
│   ├── mvnw.cmd
│   └── application.properties.example
│
├── src/
│   ├── components/
│   ├── pages/
│   ├── services/
│   ├── context/
│   ├── hooks/
│   ├── layouts/
│   └── utils/
│
├── public/
├── package.json
├── vite.config.js
├── index.html
├── .gitignore
└── README.md
```

## ⚙️ Local Setup

### Prerequisites

- JDK 21
- Node.js and npm
- MySQL
- Git

### 1. Clone Repository

```bash
git clone https://github.com/SUBHAM149/MedCore-HMS.git
cd MedCore-HMS
```

### 2. Database Setup

Create the MySQL database:

```sql
CREATE DATABASE medcore_hms_db;
```

### 3. Backend Setup

Navigate to the backend directory:

```bash
cd Backend
```

Create your local `application.properties` using `application.properties.example` as a template.

Configure your MySQL username, password, and a strong JWT secret using environment variables or local configuration. Never commit actual credentials.

Build and run the backend:

```bash
./mvnw clean install
./mvnw spring-boot:run
```

On Windows Command Prompt, use `mvnw.cmd` instead of `./mvnw`.

Backend URL:

`http://localhost:8080`

### 4. Frontend Setup

Open a new terminal in the repository root (`MedCore-HMS`).

Install dependencies:

```bash
npm install
```

Create a local `.env` file in the repository root:

```env
VITE_API_BASE_URL=http://localhost:8080/api
```

Start the frontend:

```bash
npm run dev
```

Frontend URL:

`http://localhost:5173`

## 🔐 Security

- JWT-based authentication
- Spring Security integration
- Password encoding
- Protected frontend routes
- Role-based access control
- Authenticated API communication
- Sensitive configuration excluded from Git

## 🗄️ Database

MySQL manages hospital users, roles, patients, doctors, nurses, receptionists, appointments, billing, payments, medical records, prescriptions, medicines, inventory, rooms, notifications, and audit logs.

## 📖 API Documentation

The backend uses Swagger / OpenAPI for REST API documentation.

After starting the backend, access the configured Swagger UI endpoint:

`http://localhost:8080/swagger-ui.html`

## 🎨 User Interface

- Modern healthcare dashboard
- Responsive layouts
- Professional blue-themed design
- Interactive analytics charts
- Patient and staff management screens
- PDF prescription generation

## 🧪 Testing

Core frontend and backend workflows have been tested locally.

Automated testing and code coverage reporting can be extended using JUnit 5 and JaCoCo.

## 🚀 Future Enhancements

- Cloud deployment
- Mobile application
- AI-assisted analytics
- Automated email notifications
- Advanced reporting
- Automated database backup

## 👨‍💻 Developer

### Subham Behera

**Java Full Stack Developer | Data Analytics | AI Engineer**

[![GitHub](https://img.shields.io/badge/GitHub-SUBHAM149-181717?style=for-the-badge&logo=github)](https://github.com/SUBHAM149)

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin)](https://linkedin.com/in/subham-behera07)

[![Portfolio](https://img.shields.io/badge/Portfolio-Visit-1686FF?style=for-the-badge&logo=googlechrome)](https://subham149.github.io/Personal-Portfolio-Frontend-Project/)

## 📌 Project Information

| Detail | Value |
|---|---|
| Project | MedCore HMS |
| Category | Full-Stack Web Application |
| Backend | Java 21 + Spring Boot |
| Frontend | React.js + Vite |
| Database | MySQL |
| API | REST |
| Security | Spring Security + JWT |
| Status | Core modules implemented and tested locally |
| Deployment | Not yet deployed |

---

**🏥 MedCore HMS — Empowering Healthcare Through Technology.**

**Designed & Developed with ❤️ by Subham Behera**