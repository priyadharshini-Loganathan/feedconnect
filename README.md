# FeedConnect

A full-stack web app for managing surplus food donations, connecting donors, NGOs, and volunteers.

## Features
- Registration and login with JWT authentication
- Role-based access for donors, NGOs, and volunteers
- Donors can post surplus food with quantity, pickup address, and expiry time
- Available donations shown as a list alongside an interactive map (Leaflet & OpenStreetMap)

## Tech Stack
- **Frontend:** React, Vite
- **Backend:** Java 17, Spring Boot, Spring Security, Spring Data JPA
- **Database:** MySQL

## Run Locally

**Prerequisites:** Java 17, Node.js, and MySQL.

### 1. Clone the repository
```bash
git clone [https://github.com/priyadharshini-Loganathan/feedconnect.git](https://github.com/priyadharshini-Loganathan/feedconnect.git)
cd feedconnect
```

### 2. Start the backend (PowerShell)
```powershell
cd backend
$env:DB_PASSWORD='your_mysql_password'$env:JWT_SECRET='your_long_random_secret'
.\mvnw.cmd spring-boot:run
```
The API runs at [http://localhost:8080](http://localhost:8080). The default MySQL username is `root`.

### 3. Start the frontend (second terminal, from the project folder)
```bash
cd frontend
npm install
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.
