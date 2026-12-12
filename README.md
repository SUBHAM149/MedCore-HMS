# 🏥 MedCore HMS

### Intelligent Healthcare. Seamless Management. Better Patient Care.

<p align="center">
  <img src="https://img.shields.io/badge/Java-21-orange?style=for-the-badge&logo=openjdk" alt="Java 21">
  <img src="https://img.shields.io/badge/Spring_Boot-3.5.4-6DB33F?style=for-the-badge&logo=springboot" alt="Spring Boot">
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react" alt="React">
  <img src="https://img.shields.io/badge/MySQL-Database-4479A1?style=for-the-badge&logo=mysql" alt="MySQL">
</p>

<p align="center">
  <strong>A Modern Full-Stack Hospital Management System</strong>
</p>

---

## 🌟 Project Overview

MedCore HMS is a full-stack Hospital Management System built using Java Spring Boot, React.js, and MySQL. It provides a centralized platform for managing hospital operations, patient records, medical staff, appointments, billing, prescriptions, inventory, and analytics.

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

**Backend:** Java 21, Spring Boot, Spring Security, Spring Data JPA, Hibernate, JWT, Maven.

**Frontend:** React.js, Vite, JavaScript, HTML5, CSS3, Bootstrap, Axios, React Router DOM, Recharts, jsPDF.

**Database:** MySQL.

**API Documentation:** Swagger / OpenAPI.

## 🏗️ Architecture

```text
Users
  |
  v
React.js Frontend
  |
  | REST API Requests
  v
Spring Boot Backend
  |
  | JPA / Hibernate
  v
MySQL Database
```

## 📂 Project Structure

```text
MedCore-HMS/
├── Backend/
│   ├── src/
│   └── pom.xml
│
├── Frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── services/
│   │   └── utils/
│   └── package.json
│
└── README.md
```

## ⚙️ Local Setup

### Prerequisites

- JDK 21
- Node.js and npm
- MySQL
- Maven
- Git

### Clone Repository

```bash
git clone https://github.com/SUBHAM149/MedCore-HMS.git
cd MedCore-HMS
```

### Backend Setup

Create the database:

```sql
CREATE DATABASE medcore_hms_db;
```

Configure your MySQL connection and JWT secret in the backend configuration.

Run:

```bash
mvn clean install
mvn spring-boot:run
```

Backend: `http://localhost:8080`

### Frontend Setup

Navigate to the frontend folder, install dependencies and start Vite:

```bash
npm install
```

Create `.env`:

```env
VITE_API_BASE_URL=http://localhost:8080/api
```

Run:

```bash
npm run dev
```

Frontend: `http://localhost:5173`

## 🔐 Security

- JWT-based authentication
- Spring Security integration
- Password encoding
- Protected frontend routes
- Role-based access control
- Authenticated API communication

## 🗄️ Database

MySQL stores hospital users, roles, patients, doctors, nurses, receptionists, appointments, billing, payments, medical records, prescriptions, medicines, inventory, rooms, notifications, and audit logs.

## 📖 API Documentation

The backend uses Swagger / OpenAPI for REST API documentation. Access the configured Swagger UI endpoint after starting the backend.

## 🎨 User Interface

- Modern healthcare dashboard
- Responsive layouts
- Professional blue-themed design
- Interactive analytics charts
- Patient and staff management screens
- PDF prescription generation

## 🧪 Testing

Core frontend and backend workflows have been tested locally. Further automated testing and code coverage reporting can be added using JUnit 5 and JaCoCo.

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

<p align="center">
  **🏥 MedCore HMS**
  
  *Empowering Healthcare Through Technology.*
  
  **Designed & Developed with ❤️ by Subham Behera**
</p>
