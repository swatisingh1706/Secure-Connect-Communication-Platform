# Secure Connect — Communication Platform

A secure backend communication platform built with **Node.js, Express.js, MongoDB, JWT, bcrypt, and Socket.IO**. The project demonstrates user authentication, protected note management, role-based access control, event-driven notifications, and real-time messaging.

## Features

- **User registration and login** with password hashing using bcrypt.
- **JWT authentication** for issuing and verifying access tokens.
- **Protected API routes** that require a valid Bearer token.
- **Notes CRUD API** to create, read, update, and delete a user's own notes.
- **Role-based access control (RBAC)** for restricting admin-only access.
- **EventEmitter** events for note creation, update, and deletion.
- **Real-time chat** using Socket.IO.
- **Environment configuration** using dotenv.

## Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | REST API and server |
| MongoDB | Data storage |
| bcrypt | Password hashing |
| JSON Web Token (`jsonwebtoken`) | Authentication |
| Socket.IO | Real-time bidirectional communication |
| dotenv | Environment variable management |

## Project Structure

```text
Secure-Connect-Communication-Platform/
├── config/
│   └── db.js
├── controllers/
│   ├── authController.js
│   └── notesController.js
├── events/
│   └── noteEvents.js
├── middleware/
│   └── authMiddleware.js
├── routes/
│   ├── authRoutes.js
│   └── notesRoutes.js
├── sockets/
│   └── chat.js
├── chat-test.html
├── server.js
├── package.json
├── package-lock.json
├── .env                 # Local only; do not commit
└── README.md
```

## Prerequisites

- Node.js and npm
- A MongoDB database (local MongoDB or MongoDB Atlas)
- Postman or another API client for testing

## Setup and Run

1. Clone the repository:

   ```bash
   git clone https://github.com/swatisingh1706/Secure-Connect-Communication-Platform.git
   cd Secure-Connect-Communication-Platform
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the project root:

   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   DB_NAME=secure_connect
   JWT_SECRET=your_long_random_secret
   JWT_EXPIRES_IN=10d
   ```

   Replace the MongoDB URI and JWT secret with your own values. **Never commit the `.env` file or publish database credentials / JWT secrets.**

4. Start the development server:

   ```bash
   npm run dev
   ```

   Or start it normally:

   ```bash
   npm start
   ```

5. Check the API root:

   ```text
   http://localhost:5000/
   ```

## API Endpoints

All endpoints below use the local base URL `http://localhost:5000`.

### Authentication

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/auth/signup` | Register a user | Public |
| POST | `/api/auth/login` | Authenticate a user and receive a JWT | Public |

Example signup body:

```json
{
  "username": "YourName",
  "email": "you@example.com",
  "password": "your-password"
}
```

Example login body:

```json
{
  "email": "you@example.com",
  "password": "your-password"
}
```

Use the returned token in the Authorization header for protected endpoints:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

### Notes

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/api/notes` | Get the authenticated user's notes | JWT required |
| POST | `/api/notes` | Create a note | JWT required |
| PUT | `/api/notes/:id` | Update a note by ID | JWT required |
| DELETE | `/api/notes/:id` | Delete a note by ID | JWT required |
| GET | `/api/notes/admin` | Demonstration of admin-only access | JWT + admin role |

Example note body:

```json
{
  "title": "Secure Connect",
  "content": "My first protected note."
}
```

The Notes API scopes read, update, and delete operations to the authenticated user's account.

## Real-Time Chat

After starting the server, open:

```text
http://localhost:5000/chat
```

Open the page in two browser tabs (or two browser windows), enter usernames, and send messages. Messages are broadcast to connected chat clients through Socket.IO.

## Event-Driven Notifications

The built-in Node.js `EventEmitter` is used to emit and log the following note events:

- `noteCreated`
- `noteUpdated`
- `noteDeleted`

The event messages can be observed in the server terminal while performing the corresponding Notes API operations.

## Evidence / Screenshots

The screenshots below are included as project testing evidence.

| Evidence | Screenshot |
|---|---|
| API testing — signup/login and request responses | ![API evidence 01](screenshots/evidence-01.png) |
| API testing — additional authentication / response evidence | ![API evidence 02](screenshots/evidence-02.png) |
| Notes API — request without authorization and protected response tests | ![API evidence 03](screenshots/evidence-03.png) |
| Notes API — authenticated request evidence | ![API evidence 04](screenshots/evidence-04.png) |
| Notes API — note creation response | ![API evidence 05](screenshots/evidence-05.png) |
| API testing — role / access response evidence | ![API evidence 06](screenshots/evidence-06.png) |
| Socket.IO real-time chat — browser test | ![Chat evidence 01](screenshots/evidence-07.png) |
| Socket.IO real-time chat — second browser test | ![Chat evidence 02](screenshots/evidence-08.png) |

> Note: The screenshots are reproduced from the testing-evidence document provided with the project. Keep the `screenshots/` folder alongside this README so the images render correctly on GitHub.

## Security Notes

- Passwords are stored as bcrypt hashes, not plain text.
- Protected routes verify JWTs before processing requests.
- Notes are associated with the authenticated user's ID.
- Environment secrets belong in `.env`, which should remain excluded from version control.
- This is an academic demonstration project; review and harden configuration, validation, rate limiting, and deployment settings before production use.

## Author

**Swati Singh**

GitHub: [swatisingh1706](https://github.com/swatisingh1706)

Repository: [Secure-Connect-Communication-Platform](https://github.com/swatisingh1706/Secure-Connect-Communication-Platform)
