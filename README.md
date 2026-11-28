# Online Examination Management System

A React-based Online Examination Management System that provides separate modules for administrators and students to manage and attend online examinations.

## Project Overview

The Online Examination Management System is a frontend web application developed using React.js. It allows administrators to create and manage examinations, manage student records, and view examination results. Students can register, log in, attend available examinations, and view their results and examination history.

The application uses browser LocalStorage to store user, examination, and result data.

## Features

### Admin Module
- Admin login
- Admin dashboard with examination statistics
- Create examinations with multiple-choice questions
- Add questions, options, correct answers, and marks
- Publish examinations or save them as drafts
- Edit and delete examinations
- View registered students
- View examination results

### Student Module
- Student registration and login
- Student dashboard
- View available examinations
- Attend examinations with a countdown timer
- Save answers automatically
- Resume an examination after refreshing the page while time remains
- Submit examinations and view scores
- View examination history
- Restrict each student to one attempt per examination

## Technologies Used

- HTML5
- CSS3
- Bootstrap 5
- JavaScript
- React.js
- React Router DOM
- Vite
- Browser LocalStorage

## Project Structure

```text
online-examination-management-system/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── pages/
│   ├── styles/
│   ├── utils/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Dineshchowdary18/online-examination.git
```

### 2. Navigate to the project directory

```bash
cd online-examination
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173/
```

Students can create their own accounts through the registration page.

## Important Note

This project is a frontend demonstration. It uses LocalStorage for data persistence and does not currently use a backend server or database. It is intended for academic and learning purposes, not production examination security.

## Author

B.Tech Computer Science and Engineering Student  
JNTUA College of Engineering, Anantapuramu
