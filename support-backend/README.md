# Support Backend

This is the backend for the Student Support System.

## Features
- User registration (`/api/auth/register`)
- User login (`/api/auth/login`)

## Tech Stack
- Node.js
- Express
- MongoDB (Mongoose)
- JWT for authentication
- bcrypt for password hashing

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Make sure MongoDB is running locally on the default port (27017).
3. Start the server:
   ```bash
   npm start
   ```

## Endpoints
- `POST /api/auth/register` — Register a new user
- `POST /api/auth/login` — Login and receive a JWT token

## Environment
- By default, JWT secret is hardcoded. For production, use environment variables.
