# Smart Job Preparation Planner

Smart Job Preparation Planner is a web application for students and job seekers preparing for a target role. It brings skill assessment, skill-gap review, preparation planning, practice, and progress tracking together in one dashboard.

## Problem Statement

Preparing for a job can involve scattered notes, unclear skill expectations, and inconsistent study routines. Without a clear view of current skills and preparation progress, it can be difficult to decide what to work on next or stay organized.

## Project Objectives

- Help users assess skills relevant to a target job.
- Make skill gaps easier to identify and prioritize.
- Organize preparation into plans and manageable daily tasks.
- Provide a central place for DSA and interview preparation.
- Help users review preparation progress over time.

## Main Features

- **Login and registration demo flow** for navigating the application.
- **Dashboard** with an overview of preparation activity.
- **User profile** for profile-related information.
- **Target job selection and job description** views for defining a preparation goal.
- **Skill assessment and assessment results** views.
- **Skill gap analysis** to review skills to strengthen.
- **Preparation plan** for organizing job preparation.
- **Daily tasks and weekly plan** views for structuring work.
- **Progress tracking** view.
- **DSA practice** view.
- **Mock interview preparation** view.
- **Settings** view.

The frontend includes screens and routes for these areas. Their current data is mock data for frontend development; this README does not imply a connected backend.

## Technology Stack

### Currently implemented

- **React** for the user interface.
- **Vite** for the frontend development server and build.
- **JavaScript** for application code.
- **Material UI** and its icon package for interface components.
- **React Router** for client-side navigation.
- Local mock data for frontend development.

### Planned backend technologies

These technologies are planned and are not currently implemented:

- **Java** and **Spring Boot** for backend services.
- **REST APIs** for communication between frontend and backend.
- **PostgreSQL** for persistent application data.
- **Spring Security** and **JWT** for authentication and authorization.

## Project Structure

```text
.
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── PageHeader.jsx
│   │   ├── ProgressBar.jsx
│   │   ├── ProtectedRoute.jsx
│   │   ├── Sidebar.jsx
│   │   ├── SkillCard.jsx
│   │   ├── StatCard.jsx
│   │   └── TaskCard.jsx
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── data/
│   │   ├── mockJobs.js
│   │   ├── mockSkills.js
│   │   ├── mockTasks.js
│   │   └── mockUser.js
│   ├── layouts/
│   │   ├── AuthLayout.jsx
│   │   └── DashboardLayout.jsx
│   ├── pages/
│   │   ├── assessment/
│   │   ├── auth/
│   │   ├── dashboard/
│   │   ├── dsa/
│   │   ├── interview/
│   │   ├── job/
│   │   ├── planner/
│   │   ├── profile/
│   │   ├── progress/
│   │   ├── settings/
│   │   └── skills/
│   ├── routes/
│   │   └── AppRoutes.jsx
│   ├── services/
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## Prerequisites

- [Node.js](https://nodejs.org/) (an active LTS release is recommended)
- npm, which is included with Node.js

## Frontend Setup

From the project directory, install the dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

Open the local URL printed in the terminal to use the application. The available project scripts also include:

```bash
npm run build    # Build the frontend for production
npm run preview  # Preview the production build locally
npm run lint     # Run Oxlint
```

## Implementation Status and Future Enhancements

The current project is a React frontend with routed application screens, shared UI components, and mock data. The login and registration flow is for demonstration; it is not backed by server-side user accounts.

Planned work includes implementing the Java/Spring Boot backend and REST APIs, connecting the frontend to persistent PostgreSQL data, and adding Spring Security/JWT-based authentication. These are future enhancements, not existing functionality.

## Data and Backend Note

The current frontend uses mock data to support UI development. Backend integration is planned; no Spring Boot backend, PostgreSQL database, or JWT authentication is included in the current implementation.
