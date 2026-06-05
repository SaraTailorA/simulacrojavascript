# Workspace Reservation System SPA

## Overview

The **Workspace Reservation System** is a Single Page Application (SPA) developed using vanilla JavaScript (ES6+), Vite, TailwindCSS, and JSON Server. 

This application simulates a workspace booking platform where users can authenticate, navigate through protected routes, and manage data consumed from a mock REST API. It serves as a comprehensive demonstration of modern frontend development principles, including SPA architecture, state/session management, DOM manipulation, asynchronous API requests, and role-based access control (RBAC).

## Problem Context

A modern enterprise provides various shared workspaces for its employees, including:
* Meeting Rooms
* Private Offices
* Coworking Spaces
* Auditoriums

To prevent scheduling conflicts and streamline internal organization, this platform allows employees to manage workspace reservations efficiently. The system is designed around two distinct access roles:

### 1. Administrator (`admin`)
* Has global visibility of all system reservations.
* Can create, edit, and delete any reservation.
* Has the authority to **Approve** or **Reject** pending reservations.
* Accesses specialized administrative views and metrics.

### 2. Standard User (`user`)
* Can check available workspaces and request new reservations.
* Restricted to viewing and managing **only their own** reservations.
* Can cancel their own pending reservations.

---

## Technologies Used

* **Frontend:** JavaScript ES6+, HTML5, CSS3, TailwindCSS
* **Build Tool & Bundler:** Vite
* **Mock Backend:** JSON Server
* **Process Management:** Concurrently (for parallel script execution)

---

## Project Architecture

The project follows a modular, MVC-inspired architectural pattern tailored for vanilla JavaScript SPAs:

* **`components/`**: Contains reusable UI elements (e.g., `Sidebar.js`, `ReservationCard.js`) that can be injected across different views.
* **`controllers/`**: Houses the business logic, event listeners, and API interactions. Controllers handle data fetching and DOM manipulation.
* **`views/`**: Represents the main application screens (`loginView.js`, `homeView.js`, `notFound.js`). Each view returns dynamic HTML templates.
* **`router/`**: Manages internal SPA navigation, renders views dynamically, protects private routes, and handles 404 fallbacks.
* **`utils.js`**: Stores reusable helper functions, primarily for `localStorage` session management and authentication validation.

---

## Installation & Setup

## Installation

### 1. Clone the repository


```bash
cd simulacrojavascript
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

### 4. Start JSON Server

```bash
npm run server
```

API available at:

```text
http://localhost:3000
```

Application available at:

```text
http://localhost:5173
```

---
