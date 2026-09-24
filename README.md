# MERN Jenkins Demo

A basic MERN stack application for Jenkins CI/CD demonstration.

## Technologies

- MongoDB
- Express.js
- React
- Node.js
- Jenkins
- GitHub

## Structure

```text
mern-jenkins-demo/
├── backend/
├── frontend/
├── Jenkinsfile
├── .gitignore
└── README.md
```

## Backend

```bash
cd backend
cp .env.example .env
npm install
npm start
```

Backend runs on http://localhost:5000.

## Frontend

```bash
cd frontend
npm install
npm run dev
```

## Jenkins

The Jenkinsfile performs:

1. Clone repository
2. Install backend dependencies
3. Install frontend dependencies
4. Build React frontend
5. Run a basic deployment step

Replace the Deploy stage with the deployment commands required by your environment.
