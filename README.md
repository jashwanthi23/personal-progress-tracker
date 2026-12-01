# Personal Progress Tracker

A full-stack cross-platform mobile application for creating personal tasks, tracking progress, and monitoring completion through a progress dashboard.

This project was built as a personal portfolio project to demonstrate practical knowledge of mobile application development, backend development, REST API integration, database management, Firebase authentication, Git, GitHub, and cloud deployment.

Live Application
[Open Personal Progress Tracker](https://jash2323-mobile.expo.app)

## Features

- User registration using Firebase Authentication
- User login and logout
- Secure user authentication using Firebase ID tokens
- Create personal tasks
- View all tasks belonging to the logged-in user
- Update existing tasks
- Delete tasks with confirmation
- Set task status:
  - Not Started
  - In Progress
  - Completed
- Set task priority:
  - Low
  - Medium
  - High
- Track task progress from 0% to 100%
- View overall progress through the dashboard
- Secure REST API endpoints
- PostgreSQL data persistence
- Mobile-friendly UI using React Native

## Technology Stack

### Mobile Application

- React Native
- Expo
- TypeScript

### Backend

- Node.js
- Express
- TypeScript
- REST API

### Authentication

- Firebase Authentication
- Firebase Admin SDK
- Firebase ID token verification

### Database

- PostgreSQL
- Supabase
- Prisma ORM

### Deployment

- Render - backend REST API
- Supabase - PostgreSQL database
- GitHub - source-code repository

### Development Tools

- Git
- GitHub
- Postman
- ESLint
- Prettier

## Application Architecture

```text
React Native / Expo
        |
        | Firebase Authentication
        v
Firebase
        |
        | Firebase ID Token
        v
Node.js + Express REST API
        |
        | Firebase Admin Token Verification
        v
Prisma ORM
        |
        v
Supabase PostgreSQL
```

## Authentication Flow

1. The user registers or logs in through Firebase Authentication.
2. Firebase returns an authenticated user and ID token.
3. The React Native application includes the Firebase ID token in API requests.

```text
Authorization: Bearer <Firebase-ID-Token>
```

4. The Node.js backend verifies the token using the Firebase Admin SDK.
5. The verified Firebase UID is mapped to the corresponding PostgreSQL user.
6. Task operations are restricted to the authenticated user's data.

The client does not manually control the database user ID when performing secured task operations.

## REST API

### Health

```http
GET /api/health
```

Checks whether the REST API is running.

### Database Health

```http
GET /api/database-health
```

Checks connectivity between the backend, Prisma, and PostgreSQL.

### User

```http
POST /api/users
```

Synchronizes the authenticated Firebase user with the PostgreSQL User table.

### Tasks

```http
POST /api/tasks
GET /api/tasks
GET /api/tasks/:id
PUT /api/tasks/:id
DELETE /api/tasks/:id
```

All task endpoints are protected using Firebase authentication.

## Database Design

The application contains three primary models.

### User

```text
id
firebaseUid
email
displayName
createdAt
updatedAt
```

### Task

```text
id
title
description
status
priority
progressPercentage
targetDate
userId
createdAt
updatedAt
```

### TaskNote

```text
id
note
taskId
createdAt
```

### Relationship

```text
User
 |
 +---- Task
        |
        +---- TaskNote
```

Each task belongs to a specific authenticated user.

## Progress Dashboard

The dashboard summarizes the logged-in user's tasks and displays:

- Total Tasks
- Completed Tasks
- In Progress Tasks
- Not Started Tasks
- Overall Progress Percentage

Overall progress is calculated using the progress percentage of the user's tasks.

---

## Application Demo

The project walkthrough demonstrates the main application flows:

1. Home and Dashboard
2. Task List
3. Create Task
4. Task Details
5. Update Task
6. Update confirmation
7. Delete Task
8. Delete confirmation

### Complete Annotated Demo

[View the complete annotated application demo (PDF)](screenshots/personal-progress-tracker-demo.pdf)

---

## Screenshots

### Home & Dashboard

![Home Screen](screenshots/01_Home_Screen.png)

![Progress Dashboard](screenshots/03_Progress_Dashboard.png)

### Create Task

![Add Task Form](screenshots/04_Create_Task_Add_Task_Form.png)

![Task Created Successfully](screenshots/05_Create_Task_Success.png)

![New Task in List](screenshots/06_My_Tasks_New_Task_in_List.png)

### Update Task

![Task Details](screenshots/08_Update_Task_Task_Details.png)

![Edit Task Values](screenshots/09_Update_Task_Edit_Values.png)

![My Tasks After Update](screenshots/11_My_Tasks_After_Update.png)

### Delete Task

![Delete Task Details](screenshots/12_Delete_Task_Task_Details.png)

![Delete Confirmation](screenshots/13_Delete_Task_Confirmation.png)

![My Tasks After Delete](screenshots/14_My_Tasks_After_Delete.png)

---

## Project Structure

```text
personal-progress-tracker/
|
├── mobile/
|   ├── src/
|   |   ├── api/
|   |   ├── config/
|   |   ├── screens/
|   |   └── services/
|   ├── App.tsx
|   └── package.json
|
├── backend/
|   ├── prisma/
|   ├── src/
|   |   ├── config/
|   |   ├── middleware/
|   |   ├── 08_Update_Task_Task_Details.png
|   ├── 09_Update_Task_Edit_Values.png
|   ├── 11_My_Tasks_After_Update.png
|   ├── 12_Delete_Task_Task_Details.png
|   ├── 13_Delete_Task_Confirmation.png
|   ├── 14_My_Tasks_After_Delete.png
|   └── personal-progress-tracker-demo.pdf
|
├── .gitignore
└── README.md
```

## Running the Project Locally

### Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd personal-progress-tracker
```

### Backend

```bash
cd backend
npm install
npx prisma generate
npm run dev
```

Create a local `.env` containing the required configuration:

```env
PORT=3000
DATABASE_URL=
FIREBASE_PROJECT_ID=
FIREBASE_CLIENT_EMAIL=
FIREBASE_PRIVATE_KEY=
```

Do not commit real secrets to GitHub.

### Mobile Application

```bash
cd mobile
npm install
npx expo start
```

The application can then be opened using Expo Go during development.

## Deployment Architecture

```text
Mobile Application
       |
       | HTTPS
       v
Render
Node.js / Express API
       |
       v
Supabase
PostgreSQL Database
```

The backend is hosted as a Render Web Service.

Sensitive values such as the PostgreSQL connection string and Firebase Admin credentials are stored as deployment environment variables instead of being committed to the repository.

## Security

The project implements several basic security practices:

- Firebase Authentication for identity management
- Firebase ID-token verification on protected backend endpoints
- Authentication-derived user ownership instead of trusting client-provided user IDs
- Environment variables for database credentials
- Firebase Admin private credentials excluded from Git
- `.env` excluded through `.gitignore`
- User-specific filtering for task operations

## Skills Demonstrated

This project demonstrates practical experience with:

- Cross-platform mobile application development
- React Native and Expo
- TypeScript
- Node.js and Express
- REST API design and integration
- CRUD operations
- Firebase Authentication
- Backend token verification using Firebase Admin SDK
- PostgreSQL database design
- Prisma ORM
- Relational database relationships
- Supabase PostgreSQL
- API testing using Postman
- Git source control
- GitHub repository management
- Cloud backend deployment using Render
- Environment-variable and secret management

## Project Status

Core application development is complete.

Implemented:

- Authentication
- Secure backend API
- PostgreSQL persistence
- Task CRUD operations
- Progress tracking
- Dashboard
- Cloud backend deployment
- Mobile-to-backend integration

## Purpose

This application was created as a personal learning and portfolio project to demonstrate an end-to-end full-stack mobile development workflow, from mobile UI and authentication through REST APIs, backend security, database persistence, source control, and cloud deployment.
