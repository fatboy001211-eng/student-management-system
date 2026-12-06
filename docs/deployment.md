# Deployment guide

This project retains its existing app directories: `frontend` (React/Vite),
`backend` (Express/Mongoose), and `python-backend` (FastAPI/SQLAlchemy).

## Cloud databases

### MongoDB Atlas
1. Create an Atlas M0 cluster and a database user.
2. Configure Atlas network access for your Render service. For a learning
   project, Atlas may allow `0.0.0.0/0`; use a strong password and a
   least-privilege database user.
3. Set the driver connection string as `MONGO_URI` on the Express service.

### Neon PostgreSQL
1. Create a Neon project and database.
2. Copy the connection URL with SSL enabled.
3. Set it as `DATABASE_URL` on the FastAPI service. `postgresql://` URLs are
   automatically configured to use psycopg 3.
4. Local `DB_USER`, `DB_PASSWORD`, `DB_HOST`, `DB_PORT`, and `DB_NAME` settings
   remain supported when `DATABASE_URL` is not set.

## Render APIs

The root `render.yaml` describes two web services. Create a Render Blueprint
from this Git repository and provide the secret environment values.

Express: root `backend`, build `npm ci`, start `npm start`, health `/health`.
FastAPI: root `python-backend`, build `pip install -r requirements.txt`,
start `uvicorn app.main:app --host 0.0.0.0 --port $PORT`, health `/health`.

Set `JWT_SECRET` to exactly the same strong random value in both services.
Set `ALLOWED_ORIGINS` in both services to a comma-separated list containing
your exact Vercel production URL.

Free Render web services can sleep when idle and cold-start on the next request.
Review provider limits before relying on free hosting for anything important.

## Vercel frontend

Import the repository into Vercel and set the project root directory to
`frontend`. Use Vite, build command `npm run build`, and output directory `dist`.
Add these environment variables in Vercel:

- `VITE_EXPRESS_API_URL`: Express base URL, without a trailing slash.
- `VITE_FASTAPI_API_URL`: FastAPI base URL, without a trailing slash.

Vite `VITE_*` variables are public browser configuration, never secrets.

## Local development

Copy each `.env.example` to `.env` in its respective app directory and fill
in local values. Install Node dependencies with `npm ci` in `frontend` and
`backend`. Create a Python virtual environment and install
`python-backend/requirements.txt`.

- Express: `npm run dev` from `backend`.
- FastAPI: `uvicorn app.main:app --reload --host 127.0.0.1 --port 8000` from
  `python-backend`.
- React: `npm run dev` from `frontend`.

## Before public use

- Confirm `.env` files are not tracked by Git.
- Use unique, strong database credentials and JWT secrets.
- Restrict database network access where practical.
- Test register, login, student CRUD, and course CRUD online.
- Do not use real student personal information in a demo project.
- `Base.metadata.create_all()` remains for this small project. For future
  schema changes, use migrations (such as Alembic).
