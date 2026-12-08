# Next.js + Laravel Profile App

A full stack profile management app with a Next.js frontend, Laravel JSON API, MySQL database, and Laravel Sanctum personal access tokens. Users can register, log in, view and update their profile, upload a profile photo, and log out.

## Stack

- Next.js 16 and React 19
- Laravel 13 and PHP 8.3+
- MySQL 8+
- Laravel Sanctum bearer token authentication

## Repository layout

```text
frontend-web/   Next.js app
backend-api/    Laravel API
```

## Requirements

- Node.js 20.9+
- PHP 8.3+ with `pdo_mysql`, `fileinfo`, `mbstring`, `openssl`, and `tokenizer` enabled
- Composer 2
- MySQL 8+

## Local setup

### 1. Create the database

Create an empty MySQL database (for example, `profile_app`) and a MySQL user with permission to access it.

### 2. Configure and start the Laravel API

```bash
cd backend-api
composer install
```

Copy `.env.example` to `.env`, then set `DB_DATABASE`, `DB_USERNAME`, and `DB_PASSWORD` to match your MySQL setup. Generate the Laravel application key and initialize the database and public upload storage:

```bash
php artisan key:generate
php artisan migrate
php artisan storage:link
php artisan serve
```

The API runs at `http://127.0.0.1:8000`; Laravel's health check is `http://127.0.0.1:8000/up`.

### 3. Configure and start the Next.js frontend

In a second terminal:

```bash
cd frontend-web
npm ci
```

Copy `.env.example` to `.env.local`. Set `NEXT_PUBLIC_API_URL` to the API URL plus `/api` if your backend uses a different address. Then run:

```bash
npm run dev
```

Open `http://localhost:3000`. The Laravel CORS configuration currently allows this origin; update `backend-api/config/cors.php` if the frontend runs on another origin.

## API routes

| Method | Endpoint | Auth | Purpose |
| --- | --- | --- | --- |
| POST | `/api/register` | No | Create an account |
| POST | `/api/login` | No | Sign in and receive a bearer token |
| GET | `/api/profile` | Bearer token | Fetch the signed-in user's profile |
| POST | `/api/profile/update` | Bearer token | Update profile and optional image |
| POST | `/api/logout` | Bearer token | Revoke the current token |

Profile images accept JPG, PNG, or WebP up to 2 MB. The public storage link makes uploaded images available under `/storage`.

## Production notes

- Set `APP_ENV=production`, `APP_DEBUG=false`, and a production `APP_URL`.
- Use a production-safe secret for `APP_KEY` and strong database credentials. Never commit `.env` files.
- Set `NEXT_PUBLIC_API_URL` to the deployed API URL. `NEXT_PUBLIC_` values are included in the browser bundle and must not contain secrets.
- Configure CORS for the deployed frontend origin in `backend-api/config/cors.php`.
- Run migrations during deployment and ensure Laravel's `storage` and `bootstrap/cache` directories are writable.

## Checks

Run the frontend checks from `frontend-web`:

```bash
npm run lint
npm run build
```

Run backend tests from `backend-api`:

```bash
php artisan test
```

## Suggested GitHub repository metadata

- **Name:** `nextjs-laravel-profile-app`
- **Description:** `Full stack profile management app built with Next.js, Laravel, MySQL, and Sanctum token authentication.`
