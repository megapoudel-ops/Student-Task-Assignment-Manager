# StudyPro

StudyPro is a student task and assignment manager with a React/Vite frontend and an Express/MongoDB API.

## Requirements

- Node.js and npm
- MongoDB, running locally or available through a MongoDB connection URI

## Run locally

1. In `server`, install dependencies and create a local environment file:

   ```powershell
   cd server
   npm ci
   Copy-Item .env.example .env
   ```

2. Set `JWT_SECRET` in `server/.env` to a secure, private value. Adjust `MONGODB_URI` if MongoDB is not using the local default, then start the API:

   ```powershell
   npm run dev
   ```

   The API defaults to `http://localhost:5000`.

3. In a second terminal, install frontend dependencies and start Vite:

   ```powershell
   cd client
   npm ci
   npm run dev
   ```

   The frontend defaults to `http://localhost:5173`. Its API URL can be overridden with `VITE_API_URL`.

## Checks

Run these from their respective directories:

- Frontend production build: `npm run build` in `client`
- Frontend lint: `npm run lint` in `client`
