# My API

A small REST API for managing users. Built with Node.js, Express and SQLite.

The frontend for this API is in the [user-app](https://github.com/rafi-in-the-loop/user-app) repository.

## Live API

- **Base URL:** https://my-api-y34t.onrender.com
- **Users Endpoint:** https://my-api-y34t.onrender.com/users

> **Note:** Hosted on Render's free tier (cold starts may take ~1 minute). SQLite data resets to default sample users whenever the instance restarts.

## Features

- Full CRUD: create, read, update and delete users
- Data is stored in a SQLite database file, so it stays after a restart
- Input validation with proper HTTP status codes
- CORS enabled so a browser app can call it

## Endpoints

| Method | Path         | Description                    | Success | Errors                                         |
| ------ | ------------ | ------------------------------ | ------- | ---------------------------------------------- |
| GET    | `/users`     | List all users                 | 200     |                                                |
| GET    | `/users/:id` | Get one user                   | 200     | 400 invalid id, 404 not found                  |
| POST   | `/users`     | Create a user                  | 201     | 400 missing name or city                       |
| PUT    | `/users/:id` | Replace a user's name and city | 200     | 400 invalid id or missing field, 404 not found |
| DELETE | `/users/:id` | Delete a user                  | 204     | 400 invalid id, 404 not found                  |

Request body for `POST` and `PUT`:

```json
{ "name": "Rafi", "city": "Barishal" }
```

## Run Locally

You need a recent version of Node.js (22.13 or newer), because the built-in `node:sqlite` module is used.

```bash
git clone https://github.com/rafi-in-the-loop/my-api.git
cd my-api
npm install
node server.js
```

The server runs on `http://localhost:3000`. The `users.db` database file is created automatically on the first run.

## Built With

- Node.js
- Express
- SQLite (`node:sqlite`)
- cors

## What I Learned

- Writing REST routes with Express and choosing the right status codes
- Reading input from `req.params` and `req.body`
- Writing SQL with placeholders (`?`) instead of joining user input into the query
- Always using `WHERE` with `UPDATE` and `DELETE`
- Why browsers block cross-origin requests (CORS) and how a server allows them

## AI Assistance

I wrote the routes myself, with hints and some direct fixes from AI, and tested every endpoint by hand.

## Future Improvements

- Allow only the frontend's origin in CORS instead of every origin
- Read the port from an environment variable
- Add authentication
- Deploy the API
