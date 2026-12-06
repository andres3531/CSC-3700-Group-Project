Aurora CS Course Scheduler  
CSC 3700 — Advanced Web Application Development — Milestone 3  
Authors: Andres Alvarado and Jacob Chilelli  
Aurora University — Fall 2026  
Overview:

The Aurora CS Course Scheduler allows students to track their completed computer science courses, view prerequisites, and monitor their progress through the CS Developer Track.

The final milestone introduces user authentication using bcrypt and JSON Web Tokens (JWT).

Each student can register, log in, and maintain an independent course completion history stored in MySQL.

Setup from a fresh clone

1. Clone the Milestone 3 branch

   ```bash
   git clone --branch milestone3 --single-branch https://github.com/andres3531/CSC-3700-Group-Project.git
   cd CSC-3700-Group-Project
   ```

2. Configure the frontend

   Create a .env file in the project root containing:

   ```
   VITE_API_BASE_URL=http://localhost:3002
   ```

   The frontend uses this URL for /api/courses and /api/completions.

3. Configure the Express server

   Copy server/.env.example to server/.env. Replace the placeholder database values with the credentials provided for your own MySQL database.

   Important: Do not put a trailing / after http://localhost:5173.

4. Configure the Auth server

   Copy server/.env.example to server/.env. Replace the placeholder database values with the credentials provided for your own MySQL database.

5. Install dependencies

   From the project root:

   ```bash
   npm install
   cd server
   npm install
   ```

   The frontend and Express server have separate package.json files.

6. Start both applications

   Terminal 1 — backend, from inside server/:

   ```bash
   npm run dev
   ```

   Express runs at http://localhost:3000.

   Terminal 2 — frontend, from the project root:

   ```bash
   npm run dev
   ```

   Open the local URL shown by Vite, normally http://localhost:5173. Keep both terminals running.

   Terminal 3 - backend, from auth-sever/:

   ```bash
   npm run dev
   ```

   Express runs at http://localhost:3001
