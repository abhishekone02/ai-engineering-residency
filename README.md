# InterviewPrep – Interview Practice Landing Page

## 1. Project Overview

InterviewPrep is a responsive landing-page prototype for a proposed interview preparation platform. It presents a concept designed to help candidates prepare for technical interviews, behavioural interviews, and communication-based assessments.

The project demonstrates frontend development skills using HTML, Tailwind CSS, custom CSS, and JavaScript.

## 2. Project Objectives

- Build a modern and responsive landing page.
- Create a clear navigation experience for desktop and mobile users.
- Present the proposed platform's features and preparation process.
- Provide an interactive registration form with client-side validation.
- Demonstrate accessibility and responsive design principles.

## 3. Features

- Responsive navigation with a mobile hamburger menu.
- Hero section with a dashboard-style practice preview.
- Three-step interview preparation process.
- Platform capability cards for technical, behavioural, and communication skills.
- Registration form with name, email, and target interview role fields.
- Client-side form validation and success confirmation.
- Custom SVG favicon.
- Responsive layouts for mobile, tablet, and desktop screens.

## 4. Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Page structure and content |
| Tailwind CSS | Utility-based styling and responsive layouts |
| CSS3 | Custom styling and visual refinements |
| JavaScript | Mobile navigation and form interaction |
| Git | Version control |
| GitHub | Source code hosting |
| VS Code | Development environment |

Tailwind CSS is included through its browser CDN for this development prototype.

## 5. Project Structure

```text
interview-practice-landing-page/
│
├── assets/
│   └── favicon.svg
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

## 6. How to Run the Project

### Prerequisites
- A modern web browser.
- Python 3 or another local HTTP server.
- Git (optional, for cloning the repository).

### Setup

Clone the repository:

```bash
git clone https://github.com/abhishekone02/interview-practice-landing-page.git
```

Navigate to the project directory:

```bash
cd interview-practice-landing-page
```

Start the local server:

```bash
python3 -m http.server 8000
```

Open the following URL in your browser:

```text
http://localhost:8000
```

An internet connection is required to load the Tailwind CSS browser CDN.

## 7. Form Functionality

The registration form includes:
- Required name field with minimum length validation.
- Required email field with email-format validation.
- Required target interview role selection.
- Accessible field labels and role descriptions.
- A success message after valid submission.

**Important:** This is a frontend demonstration only. Form submissions are not sent to a server or stored in a database.

## 8. Testing and Validation

The following areas were tested during development:

- Desktop layout and navigation.
- Mobile layout and navigation.
- Tablet responsive layout.
- Mobile menu opening and closing.
- Navigation link behaviour.
- Registration form validation.
- Successful form submission and confirmation.
- Form reset after submission.
- Browser console for JavaScript errors.

Screenshots of the application at different viewport sizes and its interactive form behaviour are maintained as project evidence.

## 9. Accessibility Improvements

- Semantic HTML elements.
- Labels associated with form controls.
- Accessible mobile navigation state using ARIA attributes.
- Keyboard-accessible navigation behaviour.
- Accessible form status announcements.
- Autocomplete attributes for name and email fields.

## 10. GitHub Repository

Source code:

https://github.com/abhishekone02/interview-practice-landing-page

The project was developed incrementally using Git commits to track meaningful implementation and refinement changes.

## 11. Future Enhancements

- Backend integration for registration.
- User authentication and profile management.
- Interview question database.
- AI-powered mock interview functionality.
- Performance analytics and preparation progress tracking.

## 12. Conclusion

The InterviewPrep landing-page prototype demonstrates the development of a responsive and interactive frontend interface. It combines modern styling, accessible navigation, client-side validation, and structured content to present a proposed interview preparation platform.