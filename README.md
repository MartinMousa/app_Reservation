# App Reservation

A reservation management application for Christmas events with support for children and servants registration.

## Features

- Manage children registrations with parent information
- Manage servant registrations
- Payment tracking for both children and parents
- Support for different class levels

## Database Setup

This application uses [Neon](https://neon.tech/) as the PostgreSQL database provider.

### Prerequisites

1. Create a free account at [Neon](https://console.neon.tech/)
2. Create a new project and database
3. Copy your connection string

### Configuration

1. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```

2. Update the `DATABASE_URL` in `.env` with your Neon connection string:
   ```
   DATABASE_URL=postgresql://username:password@host.neon.tech/dbname?sslmode=require
   ```

3. Push the database schema:
   ```bash
   npm run db:push
   ```

## Installation

```bash
npm install
```

## Development

Run the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5000`

## Production

Build and start the production server:

```bash
npm run build
npm start
```

## Database Schema

The application uses two main tables:

### Children
- `id`: UUID (primary key)
- `child_name`: Text
- `class_level`: Text (ثانية, ثالثة ورابعة, خامسة وسادسة)
- `child_payment`: Integer
- `is_paid`: Boolean
- `has_parent`: Boolean
- `parent_name`: Text (optional)
- `parent_payment`: Integer (optional)

### Servants
- `id`: UUID (primary key)
- `servant_name`: Text
- `payment`: Integer
- `is_paid`: Boolean

## Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run check` - Run TypeScript type checking
- `npm run db:push` - Push database schema changes to the database
