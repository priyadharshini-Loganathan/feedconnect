# FeedConnect

A full-stack web app for managing surplus food donations, connecting donors, NGOs, and volunteers.

## Live Demo
- **Frontend:** [https://feedconnect-mu.vercel.app](https://feedconnect-mu.vercel.app)
- **Backend:** Hosted on Render (Free Tier)
- **Database:** Aiven Cloud MySQL

> **Note:** Because the backend runs on Render's free tier, it spins down after inactivity. The first login or registration request may take ~50 seconds to wake up the server. Subsequent requests will be fast.

## Features
- Registration and login with JWT authentication
- Role-based access for donors, NGOs, and volunteers
- Donors can post surplus food with quantity, pickup address, and expiry time
- Available donations shown as a list alongside an interactive map (Leaflet & OpenStreetMap)

## Tech Stack
- **Frontend:** React, Vite, Leaflet
- **Backend:** Java 17, Spring Boot, Spring Security, Spring Data JPA
- **Database:** MySQL (Aiven Cloud for production)

## Run Locally

**Prerequisites:** Java 17, Node.js, and MySQL.

### 1. Clone the repository
```bash
git clone [https://github.com/priyadharshini-Loganathan/feedconnect.git](https://github.com/priyadharshini-Loganathan/feedconnect.git)
cd feedconnect
