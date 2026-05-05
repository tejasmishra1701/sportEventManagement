# 🏆 Sports Event Management Module

A full-stack MERN web application for creating, viewing, updating, and deleting sports events. Built as an academic assessment project following industry best practices.

---

## ✨ Features

- **Create Events** — Schedule sports events with full details (title, sport, date, venue, organizer, participants, status)
- **Browse Events** — Responsive card grid listing all events with status badges and key metadata
- **View Details** — Full event detail page with all fields clearly presented
- **Update Events** — Pre-filled edit form with validation for modifying any event field
- **Delete Events** — Delete with confirmation dialog to prevent accidental removal
- **Input Validation** — Client-side and server-side validation with meaningful error messages
- **Consistent API** — All responses use `{ success, data/message }` format

---

## 🛠 Tech Stack

| Layer      | Technology                              |
|------------|-----------------------------------------|
| Frontend   | React.js 18, React Router v6            |
| Backend    | Node.js, Express.js                     |
| Database   | MongoDB, Mongoose ODM                   |
| Styling    | Pure CSS (no frameworks)                |
| HTTP       | Native Fetch API (client), CORS (server)|

---

## 📋 Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- [MongoDB](https://www.mongodb.com/try/download/community) (local) or a MongoDB Atlas connection string
- npm (bundled with Node.js)

---

## 🚀 Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/sports-event-manager.git
cd sports-event-manager
```

### 2. Install server dependencies

```bash
cd server
npm install
```

### 3. Configure environment variables

```bash
# Inside the server/ directory
cp .env.example .env
```

Edit `.env` with your values:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/sports_events
```

### 4. Install client dependencies

```bash
cd ../client
npm install
```

### 5. Run the application

Open **two terminals**:

**Terminal 1 — Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 — Frontend:**
```bash
cd client
npm start
```

The React app will open at **http://localhost:3000** and proxy API requests to **http://localhost:5000**.

---

## 📡 API Endpoints

| Method | Path               | Description                    | Success Code | Error Codes    |
|--------|--------------------|--------------------------------|-------------|----------------|
| GET    | `/api/events`      | Retrieve all events            | 200         | 500            |
| POST   | `/api/events`      | Create a new event             | 201         | 400, 500       |
| GET    | `/api/events/:id`  | Retrieve a single event by ID  | 200         | 404, 500       |
| PUT    | `/api/events/:id`  | Update an existing event       | 200         | 400, 404, 500  |
| DELETE | `/api/events/:id`  | Delete an event                | 200         | 404, 500       |

All responses follow this shape:

```json
// Success
{ "success": true, "data": { ... } }

// Error
{ "success": false, "message": "Descriptive error message" }
```

---

## 📁 Folder Structure

```
sports-event-manager/
├── client/                        # React frontend
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── components/
│       │   ├── Navbar.jsx         # Sticky top navigation bar
│       │   ├── EventCard.jsx      # Event summary card + status badge
│       │   └── EventForm.jsx      # Shared create/edit form with validation
│       ├── pages/
│       │   ├── HomePage.jsx       # Lists all events in a responsive grid
│       │   ├── CreateEventPage.jsx
│       │   ├── EventDetailPage.jsx
│       │   └── UpdateEventPage.jsx
│       ├── services/
│       │   └── eventService.js    # All API calls via fetch
│       ├── App.jsx                # Router + layout
│       ├── App.css                # Global design system CSS
│       └── index.js
│
└── server/                        # Express backend
    ├── config/
    │   └── db.js                  # Mongoose connection
    ├── models/
    │   └── Event.js               # Mongoose schema & validation
    ├── routes/
    │   └── eventRoutes.js         # Route definitions
    ├── controllers/
    │   └── eventController.js     # Business logic (CRUD)
    ├── middleware/
    │   └── errorHandler.js        # Global error handler
    ├── server.js                  # Express app entry point
    ├── .env.example
    └── package.json
```

---

## 🎨 Usage

1. Visit `http://localhost:3000` to see all events
2. Click **+ Create New Event** to schedule a new sports event
3. Click any event card to view full details
4. Use **Edit Event** to update details or **Delete Event** to remove it

> **Screenshots:** *(add after running the app)*

---

## 📄 License

MIT © 2025
