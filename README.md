# My API

A small REST API for managing users. Built with Node.js, Express and PostgreSQL (Neon).

The frontend for this API is in the [user-app](https://github.com/rafi-in-the-loop/user-app) repository.

## Live Demo

- **Frontend:** https://user-app-kappa-snowy.vercel.app
- **API base URL:** https://my-api-y34t.onrender.com
- **Users endpoint:** https://my-api-y34t.onrender.com/users

> **Note:** The API is hosted on Render's free tier, so the first request after a period of inactivity may take about a minute (cold start). Data is stored in Neon PostgreSQL and is not lost on restart.

## Features

- Full CRUD: create, read, update and delete users
- Data is stored in a PostgreSQL database (Neon), so it persists across restarts and redeploys
- Input validation with proper HTTP status codes
- CORS restricted to the frontend's origin
- Configuration through environment variables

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

You need Node.js (a recent version that supports `--env-file`, 20.6 or newer) and a PostgreSQL database, for example a free one from [Neon](https://neon.tech).

```bash
git clone https://github.com/rafi-in-the-loop/my-api.git
cd my-api
npm install
```

Create a `.env` file in the project folder:

```
DATABASE_URL=your_postgres_connection_string
FRONTEND_URL=http://localhost:5173
```

Then start the server:

```bash
npm run dev
```

The server runs on `http://localhost:3000`. The `users` table is created automatically on the first run, and sample data is added if the table is empty.

## Environment Variables

| Name           | Purpose                                          |
| -------------- | ------------------------------------------------ |
| `DATABASE_URL` | PostgreSQL connection string                     |
| `FRONTEND_URL` | Allowed CORS origin (defaults to localhost:5173) |
| `PORT`         | Port to listen on (defaults to 3000)             |

## Built With

- Node.js
- Express
- PostgreSQL (Neon) with `pg`
- cors

## What I Learned

- Writing REST routes with Express and choosing the right status codes
- Reading input from `req.params` and `req.body`
- Writing SQL with placeholders (`$1`, `$2`) instead of joining user input into the query
- Always using `WHERE` with `UPDATE` and `DELETE`
- Why browsers block cross-origin requests (CORS) and how a server allows them
- Why a free host's disk is temporary, and why data belongs in an external database
- Keeping secrets in environment variables, never in Git

## AI Assistance

I wrote the routes myself, with hints and some direct fixes from AI, and tested every endpoint by hand.

## Future Improvements

- Add authentication
- Move database code into its own module
- Add automated tests
