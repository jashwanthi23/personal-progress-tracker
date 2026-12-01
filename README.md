\# Personal Progress Tracker



A full-stack cross-platform mobile application for creating personal tasks, tracking progress, and monitoring completion through a progress dashboard.



This project was built as a personal portfolio project to demonstrate practical knowledge of mobile application development, backend development, REST API integration, database management, Firebase authentication, Git, GitHub, and cloud deployment.



\## Features



\- User registration using Firebase Authentication

\- User login and logout

\- Secure user authentication using Firebase ID tokens

\- Create personal tasks

\- View all tasks belonging to the logged-in user

\- Update existing tasks

\- Delete tasks with confirmation

\- Set task status:

&#x20; - Not Started

&#x20; - In Progress

&#x20; - Completed

\- Set task priority:

&#x20; - Low

&#x20; - Medium

&#x20; - High

\- Track task progress from 0% to 100%

\- View overall progress through the dashboard

\- Secure REST API endpoints

\- PostgreSQL data persistence

\- Mobile-friendly UI using React Native



\## Technology Stack



\### Mobile Application



\- React Native

\- Expo

\- TypeScript



\### Backend



\- Node.js

\- Express

\- TypeScript

\- REST API



\### Authentication



\- Firebase Authentication

\- Firebase Admin SDK

\- Firebase ID token verification



\### Database



\- PostgreSQL

\- Supabase

\- Prisma ORM



\### Deployment



\- Render - backend REST API

\- Supabase - PostgreSQL database

\- GitHub - source-code repository



\### Development Tools



\- Git

\- GitHub

\- Postman

\- ESLint

\- Prettier



\## Application Architecture



```text

React Native / Expo

&#x20;       |

&#x20;       | Firebase Authentication

&#x20;       v

Firebase

&#x20;       |

&#x20;       | Firebase ID Token

&#x20;       v

Node.js + Express REST API

&#x20;       |

&#x20;       | Firebase Admin Token Verification

&#x20;       v

Prisma ORM

&#x20;       |

&#x20;       v

Supabase PostgreSQL

```



\## Authentication Flow



1\. The user registers or logs in through Firebase Authentication.

2\. Firebase returns an authenticated user and ID token.

3\. The React Native application includes the Firebase ID token in API requests.



```text

Authorization: Bearer <Firebase-ID-Token>

```



4\. The Node.js backend verifies the token using the Firebase Admin SDK.

5\. The verified Firebase UID is mapped to the corresponding PostgreSQL user.

6\. Task operations are restricted to the authenticated user's data.



The client does not manually control the database user ID when performing secured task operations.



\## REST API



\### Health



```http

GET /api/health

```



Checks whether the REST API is running.



\### Database Health



```http

GET /api/database-health

```



Checks connectivity between the backend, Prisma, and PostgreSQL.



\### User



```http

POST /api/users

```



Synchronizes the authenticated Firebase user with the PostgreSQL User table.



\### Tasks



```http

POST /api/tasks

GET /api/tasks

GET /api/tasks/:id

PUT /api/tasks/:id

DELETE /api/tasks/:id

```



All task endpoints are protected using Firebase authentication.



\## Database Design



The application contains three primary models.



\### User



```text

id

firebaseUid

email

displayName

createdAt

updatedAt

```



\### Task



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



\### TaskNote



```text

id

note

taskId

createdAt

```



Relationship:



```text

User

&#x20;|

&#x20;+---- Task

&#x20;       |

&#x20;       +---- TaskNote

```



Each task belongs to a specific authenticated user.



\## Progress Dashboard



The dashboard summarizes the logged-in user's tasks and displays:



\- Total Tasks

\- Completed Tasks

\- In Progress Tasks

\- Not Started Tasks

\- Overall Progress Percentage



Overall progress is calculated using the progress percentage of the user's tasks.



\## Application Demo



The project includes a walkthrough covering the main application flows:



1\. Progress Dashboard

2\. Task List

3\. Create Task

4\. Task Details

5\. Update Task

6\. Update confirmation

7\. Delete confirmation



\### Demo Walkthrough



\C:\Users\j.selvamurthy\personal-progress-tracker\screenshots\personal-progress-tracker-demo.pdf



\## Screenshots



\### Home \& Dashboard

!\[Home Screen](Screenshots/01\_Home\_Screen.png)

!\[Progress Dashboard](Screenshots/03\_Progress\_Dashboard.png)



\### Create Task

!\[Add Task Form](Screenshots/04\_Create\_Task\_Add\_Task\_Form.png)

!\[Task Created Successfully](Screenshots/05\_Create\_Task\_Success.png)

!\[New Task in List](Screenshots/06\_My\_Tasks\_New\_Task\_in\_List.png)



\### Update Task

!\[Task Details](Screenshots/08\_Update\_Task\_Task\_Details.png)

!\[Edit Task Values](Screenshots/09\_Update\_Task\_Edit\_Values.png)

!\[My Tasks After Update](Screenshots/11\_My\_Tasks\_After\_Update.png)



\### Delete Task

!\[Delete Task Details](Screenshots/12\_Delete\_Task\_Task\_Details.png)

!\[Delete Confirmation](Screenshots/13\_Delete\_Task\_Confirmation.png)

!\[My Tasks After Delete](Screenshots/14\_My\_Tasks\_After\_Delete.png)

\## Project Structure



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

|   |   ├── routes/

|   |   ├── services/

|   |   └── server.ts

|   ├── package.json

|   └── tsconfig.json

|

├── screenshots/

|   └── personal-progress-tracker-demo.pdf

|

├── .gitignore

└── README.md

```



\## Running the Project Locally



\### Clone the repository



```bash

git clone YOUR\_GITHUB\_REPOSITORY\_URL

cd personal-progress-tracker

```



\### Backend



```bash

cd backend

npm install

npx prisma generate

npm run dev

```



Create a local `.env` containing the required configuration:



```env

PORT=3000

DATABASE\_URL=

FIREBASE\_PROJECT\_ID=

FIREBASE\_CLIENT\_EMAIL=

FIREBASE\_PRIVATE\_KEY=

```



Do not commit real secrets to GitHub.



\### Mobile Application



```bash

cd mobile

npm install

npx expo start

```



The application can then be opened using Expo Go during development.



\## Deployment Architecture



```text

Mobile Application

&#x20;      |

&#x20;      | HTTPS

&#x20;      v

Render

Node.js / Express API

&#x20;      |

&#x20;      v

Supabase

PostgreSQL Database

```



The backend is hosted as a Render Web Service.



Sensitive values such as the PostgreSQL connection string and Firebase Admin credentials are stored as deployment environment variables instead of being committed to the repository.



\## Security



The project implements several basic security practices:



\- Firebase Authentication for identity management

\- Firebase ID-token verification on protected backend endpoints

\- Authentication-derived user ownership instead of trusting client-provided user IDs

\- Environment variables for database credentials

\- Firebase Admin private credentials excluded from Git

\- `.env` excluded through `.gitignore`

\- User-specific filtering for task operations



\## Skills Demonstrated



This project demonstrates practical experience with:



\- Cross-platform mobile application development

\- React Native and Expo

\- TypeScript

\- Node.js and Express

\- REST API design and integration

\- CRUD operations

\- Firebase Authentication

\- Backend token verification using Firebase Admin SDK

\- PostgreSQL database design

\- Prisma ORM

\- Relational database relationships

\- Supabase PostgreSQL

\- API testing using Postman

\- Git source control

\- GitHub repository management

\- Cloud backend deployment using Render

\- Environment-variable and secret management



\## Project Status



Core application development is complete.



Implemented:



\- Authentication

\- Secure backend API

\- PostgreSQL persistence

\- Task CRUD operations

\- Progress tracking

\- Dashboard

\- Cloud backend deployment

\- Mobile-to-backend integration



\## Purpose



This application was created as a personal learning and portfolio project to demonstrate an end-to-end full-stack mobile development workflow, from mobile UI and authentication through REST APIs, backend security, database persistence, source control, and cloud deployment.

