# Aayu - Care Beyond Distance

Elder-care web app connecting seniors, family members, doctors and admin.

## Features
- Senior, Family Member, Doctor and Admin roles
- Family connection with senior code and access permissions
- Medicine reminders and health records
- Doctor search and appointment booking
- Nursing community listings managed by Admin
- SOS alert for family and admin
- English, Hindi and Marathi language switch

## Tech stack
React + Tailwind CSS | Spring Boot | MySQL | JWT auth

## Project structure
- `frontend/` - React + Tailwind frontend
- `backend/` - Spring Boot backend
- Database: MySQL, schema `aayu_seniorcare_db`

## Run backend
Set environment variables first:
- `DB_USER` - MySQL username, default `root`
- `DB_PASSWORD` - your MySQL password
- `JWT_SECRET` - long secret key

Then run `AayuBackendApplication` in IntelliJ, or:

    cd backend
    ./mvnw spring-boot:run

Backend runs on http://localhost:8080

## Run frontend

    cd frontend
    npm install
    npm run dev

Frontend runs on http://localhost:5173

## Team rules
See CONTRIBUTING.md. One issue = one branch = one pull request.