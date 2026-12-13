# Notes App

A small notes management application built for the S4 team learning task.

The purpose of this project is to practice Laravel, Inertia.js, React, PostgreSQL, and Pest before starting the Sakura LMS Core development tasks.

## Tech Stack

- Laravel 13
- PHP 8.5
- React
- TypeScript
- Inertia.js
- Tailwind CSS
- PostgreSQL 16
- Docker Compose
- Pest

## Features

- User registration and authentication
- View personal notes
- Create notes
- Edit notes
- Delete notes
- Server-side validation
- User-based authorization
- Separate development and testing databases
- Automated feature tests

## Requirements

- PHP compatible with composer.json
- Composer
- Node.js and npm
- Docker Desktop or Docker Engine with Compose
- Git
- PHP PostgreSQL extensions

## Installation

Clone the repository and open the project directory.

Install dependencies:

```bash
composer install
npm ci
```

Create the environment file:

```bash
cp .env.example .env
```

Generate the application key:

```bash
php artisan key:generate
```

Configure PostgreSQL in `.env`:

```dotenv
DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=25433
DB_DATABASE=notes_app
DB_USERNAME=notes_user
DB_PASSWORD=notes_local
```

These credentials are intended for local development only.

Start PostgreSQL:

```bash
docker compose up -d
```

Run database migrations:

```bash
php artisan migrate
```

Build frontend assets:

```bash
npm run build
```

Start the application:

```bash
composer run dev
```

Open http://localhost:8000 in your browser.

Register an account and navigate to:

http://localhost:8000/notes

## Database

The project uses PostgreSQL 16 running in Docker.

| Database       | Purpose           |
| -------------- | ----------------- |
| notes_app      | Local development |
| notes_app_test | Automated testing |

PostgreSQL is exposed only on localhost using port 25433.

A persistent Docker volume is used to preserve database data.

## Testing

Run the Notes feature tests:

```bash
php artisan test --filter=NoteTest
```

Run the complete test suite:

```bash
php artisan test
```

### Notes Test Coverage

- Display personal notes
- Create a note
- Update a note
- Delete a note
- Validate required fields
- Redirect unauthenticated users
- Prevent access to another user's notes
- Prevent unauthorized updates
- Prevent unauthorized deletion

### Test Results

| Test Suite          |      Tests | Assertions |
| ------------------- | ---------: | ---------: |
| Notes feature tests |   9 passed |         41 |
| Complete test suite | 103 passed |        380 |

## Code Quality

PHP formatting:

```bash
php vendor/bin/pint --test
```

Frontend formatting and linting:

```bash
npm run check
```

TypeScript checking:

```bash
npm run types:check
```

Production build:

```bash
npm run build
```

All checks passed successfully during local development.

## Security

- Authentication is required for all notes routes.
- Users can only access their own notes.
- Ownership is verified before updating or deleting a note.
- Input is validated on the server.
- Automated tests use a separate PostgreSQL database.

## Learning Outcomes

- Laravel MVC architecture
- Eloquent ORM and relationships
- Database migrations
- Resource routes and middleware
- Authentication and authorization
- Inertia page rendering
- React state and form management
- PostgreSQL integration with Docker
- Automated testing with Pest
