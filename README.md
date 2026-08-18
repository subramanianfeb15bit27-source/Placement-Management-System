Placement Management System

A full-stack web application designed to streamline and digitize the campus placement process. The system provides separate functionalities for Students and Placement Administrators, enabling efficient management of students, companies, job opportunities, applications, interviews, and notifications.

🚀 Features
👨‍🎓 Student Features
Student registration and login
JWT-based authentication
View and update profile
Browse companies and job opportunities
View job and company details
Apply for eligible jobs
Track application status
View interview schedules
Receive placement-related notifications
Secure role-based access
👨‍💼 Admin Features
Secure admin login
Admin dashboard with placement statistics
Manage student records
Add, update, and delete companies
Create and manage job opportunities
View and manage student applications
Schedule and manage interviews
Send and manage notifications
Search, filter, and paginate data
Role-based authorization
🛠️ Tech Stack
Frontend
React.js
React Router DOM
Axios
Context API
JavaScript
HTML5
CSS3
Vite
Backend
Node.js
Express.js
RESTful APIs
JWT Authentication
Mongoose
MVC Architecture
Database
MongoDB
Tools
Git
GitHub
Postman
VS Code
📂 Project Structure
placement_management/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── app.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── styles/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
🔐 Authentication and Authorization

The application uses JSON Web Tokens (JWT) for authentication.

The authentication flow is:

User Login
    ↓
JWT Token Generated
    ↓
Token Stored in Local Storage
    ↓
Axios Attaches Token to API Requests
    ↓
Protected Routes
    ↓
Role-Based Access Control

The system supports separate access for:

Student
Admin / Placement Officer

Users can only access pages and operations authorized for their respective roles.

⚙️ Installation and Setup
1. Clone the Repository
git clone https://github.com/subramanianfeb15bit27-source/Placement-Management-System

Navigate to the project directory:

cd placement_management
Backend Setup

Navigate to the backend directory:

cd backend

Install dependencies:

npm install

Create a .env file using .env.example as a reference:

PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/your_database_name
JWT_SECRET=your_long_secure_jwt_secret
JWT_EXPIRE=30d

Start the backend server:

npm run dev

The backend server will run on:

http://localhost:5000
Frontend Setup

Open another terminal and navigate to the frontend directory:

cd frontend

Install dependencies:

npm install

Start the React development server:

npm run dev

The frontend application will typically run on:

http://localhost:5173
🔗 API Architecture

The backend follows a structured MVC architecture:

Client
   ↓
Routes
   ↓
Controllers
   ↓
Models
   ↓
MongoDB Database

The application includes APIs for:

Authentication
Students
Companies
Jobs
Applications
Interviews
Notifications
Admin dashboard and management
📊 Core Modules
Module	Description
Authentication	Student and admin authentication using JWT
Student Management	Profile management and student-related operations
Company Management	Add, update, view, and delete companies
Job Management	Create and manage placement opportunities
Applications	Students can apply for jobs and track status
Interviews	Schedule and manage student interviews
Notifications	Placement-related notifications for students
Admin Dashboard	View placement statistics and manage the system
🧪 Testing

The backend APIs were tested using Postman to verify:

Authentication
Authorization
CRUD operations
Protected routes
Role-based access
Error handling
API responses
🎯 Key Concepts Demonstrated

This project demonstrates practical knowledge of:

Full-Stack Web Development
React.js
Node.js
Express.js
MongoDB
RESTful API Development
MVC Architecture
JWT Authentication
Role-Based Authorization
CRUD Operations
Context API
Protected Routes
Search, Filtering, and Pagination
Form Validation
Error Handling
Responsive Web Design
🔮 Future Enhancements

Possible future improvements include:

Resume upload and storage
Email notifications
Company HR portal
Advanced analytics and charts
PDF and Excel report generation
Automated eligibility checking
AI-based job recommendations
Deployment using cloud services
👨‍💻 Author

Nithish Saravanan

Aspiring Software Engineer | Full-Stack Developer