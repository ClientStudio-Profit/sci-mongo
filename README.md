# SCI Server with Mongo

## Setup

1. Install dependencies with `npm install`.
2. Create a `.env` file and set `MONGO_URI` to your MongoDB connection string. You can also set `PORT`; it defaults to `4000`.
3. Start the server with `npm start` (or `npm run server` for development).

The server starts after connecting to MongoDB.

## API documentation

The OpenAPI 3.0 specification is available at `GET /api-docs.json`. The root endpoint, `GET /`, returns a JSON message confirming that the API is running. `GET /health` reports API health.

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/` | API running status |
| GET | `/health` | API health |
| GET | `/api-docs.json` | OpenAPI specification |
| GET | `/participants` | List participants |
| POST | `/participants` | Create a participant |
| PUT | `/participants/:id` | Update a participant |
| DELETE | `/participants/:id` | Delete a participant |
| GET | `/likes` | List likes |
| POST | `/likes/submit` | Submit likes |
| DELETE | `/likes/deleteAll` | Delete all likes and matches |
| DELETE | `/likes/:id` | Delete a like and its matches |
| GET | `/matches` | List matches |
| POST | `/matches/generate` | Generate matches from mutual likes |
| DELETE | `/matches` | Delete all matches |
