
# InterviewPrep – Interview Practice Landing Page

A responsive interview preparation landing page with an interactive registration form, Flask REST API, and PostgreSQL database integration.

## 1. Project Overview

InterviewPrep is a web application designed to introduce an interview preparation platform. Visitors can explore its features, understand the preparation process, and register their interest by submitting a form.

Registration details are validated by a Flask backend and stored in a PostgreSQL database.

## 2. Features

- Responsive landing page for desktop, tablet, and mobile.
- Mobile navigation with keyboard accessibility.
- Hero section and platform overview.
- Interview preparation process and feature cards.
- Interactive interest registration form.
- Client-side form validation.
- Flask REST API for registration.
- Server-side input validation.
- PostgreSQL database storage.
- Success and error messages after form submission.

## 3. Technology Stack

### Frontend
- HTML5
- CSS3
- JavaScript
- Tailwind CSS (browser CDN)

### Backend
- Python
- Flask
- Flask-CORS
- Psycopg 3
- python-dotenv

### Database
- PostgreSQL
- pgAdmin 4

### Development Tools
- Visual Studio Code
- Git and GitHub
- Docker

## 4. Project Structure

```text
interview-practice-landing-page/
│
├── assets/
│   └── favicon.svg
│
├── backend/
│   ├── .env
│   ├── app.py
│   └── requirements.txt
│
├── css/
│   └── style.css
│
├── js/
│   └── script.js
│
├── .gitignore
├── index.html
└── README.md
```

Note: `.env` contains local database credentials and is excluded from Git. The Python virtual environment is also excluded.

## 5. Database Design

Database name: `interviewprep_db`

Table: `interest_submissions`

| Column | Data Type | Description |
|---|---|---|
| id | BIGINT | Primary key |
| name | VARCHAR(100) | User's name |
| email | VARCHAR(255) | User's email |
| target_role | VARCHAR(100) | Selected career role |
| created_at | TIMESTAMPTZ | Submission timestamp |

## 6. Backend API

### Health Check

`GET /api/health`

Checks the Flask API and PostgreSQL database connection.

### Register Interest

`POST /api/register`

Accepts JSON data:

```json
{
  "name": "Test User",
  "email": "test@example.com",
  "role": "Software Developer"
}
```

The backend validates the input and inserts the registration into PostgreSQL.

Successful submissions return HTTP `201 Created`.

## 7. Local Setup and Execution

### Prerequisites

- Python 3
- PostgreSQL
- Git

### Step 1: Clone the repository

```bash
git clone https://github.com/abhishekone02/interview-practice-landing-page.git
cd interview-practice-landing-page
```

### Step 2: Configure PostgreSQL

Create a database named `interviewprep_db` and a PostgreSQL user with appropriate permissions.

Create the `interest_submissions` table using the database schema described above.

### Step 3: Configure environment variables

Create `backend/.env`:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=interviewprep_db
DB_USER=interviewprep_user
DB_PASSWORD=your_database_password
```

Replace the password with your own PostgreSQL password.

### Step 4: Install backend dependencies

```bash
cd backend
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
```

### Step 5: Start the backend

From the `backend` directory:

```bash
.venv/bin/python app.py
```

The backend runs at:

`http://127.0.0.1:5000`

### Step 6: Start the frontend

Open another terminal in the project root:

```bash
python3 -m http.server 8000
```

Open the application:

`http://localhost:8000`


## 8. Testing

The backend includes automated unit tests using Python's unittest framework.

Run the tests from the backend directory:

```bash
.venv/bin/python -m unittest discover -s tests -v

The automated test suite covers:
- API health endpoint.
- Successful registration.
- Missing required fields.
- Invalid email validation.
- Invalid target role validation.
All five automated tests passed successfully.


## 9. GitHub Repository

Source code:

https://github.com/abhishekone02/interview-practice-landing-page

The project was developed incrementally using Git commits to track meaningful implementation and refinement changes.

## 10. Future Enhancements

- User authentication and profile management.
- Interview question database.
- AI-powered mock interview functionality.
- Performance analytics and preparation progress tracking.

## 11. Conclusion

InterviewPrep demonstrates a responsive and accessible frontend integrated with a Python Flask backend and PostgreSQL database. It supports validated user registration, persistent data storage, and database inspection through pgAdmin.
