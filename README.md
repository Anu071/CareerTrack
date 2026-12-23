# CareerTrack – Job Application Tracker

A full-stack web application that helps users manage and track their job applications in one place.

## Live Demo

**Frontend:** https://careertrack-ivory.vercel.app

**Backend:** https://careertrack-backend-kiat.onrender.com

## Features

- User registration and login
- JWT-based authentication
- Secure password hashing using BCrypt
- User-specific application data isolation
- Add, edit, view and delete job applications
- Search applications by company or role
- Filter applications by application status
- Dashboard with application statistics
- Responsive UI for desktop and mobile devices

## Tech Stack

**Frontend**
- React.js
- JavaScript
- HTML5
- CSS3
- Axios
- Vite

**Backend**
- Java 21
- Spring Boot
- Spring Security
- Spring Data JPA
- Hibernate
- JWT Authentication
- Maven

**Database**
- PostgreSQL
- Neon PostgreSQL

**Deployment & Tools**
- Vercel
- Render
- Git & GitHub
- Postman
- VS Code

## Application Architecture

React frontend communicates with the Spring Boot REST API using Axios.

The backend handles authentication, business logic and database operations. PostgreSQL stores user and job application information.

Each authenticated user can access only their own job application records.

## Application Statuses

- Applied
- Interview
- Selected
- Rejected

## Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/Anu071/CareerTrack.git
cd CareerTrack
```

### 2. Start the Backend

Open the backend folder:

```bash
cd backend
```

Configure your PostgreSQL database and required environment variables before starting the application.

Run:

```bash
./mvnw spring-boot:run
```

On Windows PowerShell:

```powershell
.\mvnw.cmd spring-boot:run
```

Backend runs at:

`http://localhost:8080`

### 3. Start the Frontend

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file in the frontend folder:

```env
VITE_API_BASE_URL=http://localhost:8080
```

Start the development server:

```bash
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## Security

- Passwords are hashed using BCrypt.
- JWT tokens are used for authentication.
- Protected API endpoints require valid authentication.
- User-specific data access is enforced on the backend.
- Sensitive configuration and credentials are kept outside the public repository.

## Future Improvements

- Application deadline reminders
- Resume management
- Analytics and reporting
- Email notifications

## Author

**Anup Waitkar**

B.Tech – Artificial Intelligence & Data Science  
KDK College of Engineering, Nagpur

GitHub: https://github.com/Anu071

---

*CareerTrack – Organize your job search. Track your progress. Move forward.*