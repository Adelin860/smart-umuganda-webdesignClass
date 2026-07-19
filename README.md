# SmartUmuganda — Citizens Portal for Kigali

SmartUmuganda is a responsive web design project that simulates a civic reporting platform for Kigali. It allows residents to report infrastructure issues, track progress, and interact with role-based dashboards for organizations and administrators.

![SmartUmuganda Hero](media/image.png)

## Overview

The project is designed to extend the spirit of Umuganda into everyday life by giving citizens a digital way to report problems such as potholes, broken streetlights, water issues, and sanitation concerns. The platform combines a polished landing experience with interactive forms, progress tracking, and demo dashboards for different user roles.

## Project Purpose

This is a web design class project focused on:
- responsive layout design
- polished UI/UX for civic services
- interactive forms and user flows
- role-based dashboard experiences
- modern styling with glassmorphism and animations

## Project Structure

```text
smart-umuganda-webdesignClass/
├── index.html
├── quiz.html
├── README.md
├── css/
│   ├── index.css
│   ├── style.css
│   ├── tracker.css
│   ├── form.css
│   ├── admin/
│   │   └── dashbaord.css
│   └── organization/
│       └── organization.css
├── media/
│   ├── image.png
│   ├── video.mp4
│   ├── pothholes.jpg
│   ├── street light.jpg
│   ├── water.jpg
│   └── kigalinight.jpg
├── scripts/
│   ├── home.js
│   ├── form.js
│   ├── tracker.js
│   ├── admin/
│   │   └── admin-dashboard.js
│   ├── organization/
│   │   └── organization-dashboard.js
│   └── auth/
│       └── auth.js
└── websections/
    ├── form.html
    ├── tracker.html
    ├── authentication/
    │   └── login.html
    ├── organization/
    │   └── organization-dashboard.html
    └── admin/
        └── admin-dashboard.html
```

## Main Pages

- Home page: [index.html](index.html)
- Report form: [websections/form.html](websections/form.html)
- Tracker page: [websections/tracker.html](websections/tracker.html)
- Login page: [websections/authentication/login.html](websections/authentication/login.html)
- Organization dashboard: [websections/organization/organization-dashboard.html](websections/organization/organization-dashboard.html)
- Admin dashboard: [websections/admin/admin-dashboard.html](websections/admin/admin-dashboard.html)

## Features

### Home Page
- hero section with video background
- mission and impact sections
- infrastructure category cards
- recent report feed
- buttons for reporting and tracking issues

### Report Submission Flow
- form for citizen issue reporting
- fields for name, phone number, category, urgency, description, and location
- optional image upload support
- location capture with browser geolocation
- success state after submission

### Tracker Page
- ticket lookup experience
- dynamic progress and status display
- live-style metrics for city maintenance operations

### Authentication and Role-Based Dashboards
- login/register switching UI
- demo accounts for admin and organization users
- redirect to different dashboards based on role

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript
- Font Awesome icons
- Google Fonts
- Responsive design techniques

## Getting Started

This is a static website, so no special build step is required.

### Option 1: Open directly
- open [index.html](index.html) in your browser

### Option 2: Run a local server
From the project folder, run:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## Demo Accounts

The login page includes demo accounts for testing the role-based experience.

- Admin account
- Organization account

## Notes

- The project uses mock/demo data for dashboards and tracking views.
- It is intended as a front-end/web design prototype rather than a fully connected backend system.
- Images and media are stored in the [media](media) folder.

## Credits

Project: SmartUmuganda — City of Kigali Citizens Portal

Created as part of a web design class project.
