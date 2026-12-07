# MERN Task Manager - Jenkins Practical

A full-stack Task Manager built with MongoDB, Express.js, React.js and Node.js. Jenkins automates backend tests and the frontend production build.

## Tech stack
- MongoDB + Mongoose: store tasks
- Express.js + Node.js: REST API
- React + Vite: user interface
- Jenkins: CI pipeline

## Project structure
```text
mern-jenkins-demo/
├── backend/
│   ├── models/Task.js
│   ├── routes/tasks.js
│   ├── server.js
│   ├── server.test.js
│   └── .env.example
├── frontend/
│   ├── src/App.jsx
│   ├── src/main.jsx
│   └── src/style.css
├── Jenkinsfile
└── README.md
```

## Run locally
1. Install Node.js and MongoDB, then start the MongoDB service.
2. In a terminal:
   ```bash
   cd backend
   cp .env.example .env
   npm install
   npm start
   ```
3. In another terminal:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
4. Open the Vite URL shown in the terminal (normally http://localhost:5173).

The backend uses port 5000 and MongoDB database `mern_jenkins_demo`. The frontend proxies `/api` requests to the backend.

## API endpoints
- `GET /api/health` - API and database status
- `GET /api/tasks` - list tasks
- `POST /api/tasks` - create a task (`{ "title": "Study Jenkins" }`)
- `PATCH /api/tasks/:id` - update completion (`{ "completed": true }`)
- `DELETE /api/tasks/:id` - delete a task

## Jenkins practical
Create a Pipeline job and select **Pipeline script from SCM**:
- SCM: Git
- Repository: https://github.com/DeeptiBaghel-hub/mern-jenkins-demo.git
- Credentials: none for this public repository
- Branch: `*/main`
- Script Path: `Jenkinsfile`

The Jenkins pipeline installs backend dependencies, runs automated API tests, installs frontend dependencies, creates the React production build, and copies it into the Jenkins workspace's `deploy/frontend` folder. This final step is a demo artifact, not a live hosting deployment.

The CI tests do not require a running MongoDB instance; they also verify the API's response when the database is disconnected.
