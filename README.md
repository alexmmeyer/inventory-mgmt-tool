# Inventory Management Tool

A seat inventory management system for tracking and managing seat allocations across multiple events, packages, and season tickets.

## Features

- Visual seat map interface
- Multi-event support (season, packages, individual events)
- Seat hold management with color coding
- Kill and resale status tracking
- Bulk seat operations
- Real-time seat status updates
- List view with advanced filtering
- Propagation of changes across parent/child event relationships

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (version 18.x or higher)
- **PostgreSQL** (version 12 or higher)
- **npm** (comes with Node.js)

## Getting Started

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd inventory-mgmt-tool-3
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Environment Variables

Copy the example environment file and configure it with your database credentials:

```bash
cp .env.example .env
```

Edit `.env` and set your database connection string:

```
DATABASE_URL=postgresql://username:password@localhost:5432/inventory_mgmt
PORT=3000
NODE_ENV=development
```

### 4. Set Up the Database

#### Create the Database

First, create a PostgreSQL database:

```bash
# Using psql
createdb inventory_mgmt

# Or connect to PostgreSQL and run:
# CREATE DATABASE inventory_mgmt;
```

#### Run Migrations

Apply the database schema migrations:

```bash
npm run db:migrate
```

This will create all necessary tables (seats, config, etc.) in your database.

#### Seed Initial Data

Populate the database with starter seat map data:

```bash
npm run db:seed
```

This creates seats for:
- 6 events: `season`, `packageA`, `packageB`, `event1`, `event2`, `event3`
- 4 sections: `101`, `102`, `103`, `104`
- 5 rows per section: `A`, `B`, `C`, `D`, `E`
- 5 seats per row: `1`, `2`, `3`, `4`, `5`
- Total: **600 seats** (100 per event)

### 5. Start the Server

```bash
npm start
```

The application will be available at `http://localhost:3000`

## Development

### Available Scripts

- `npm start` - Start the production server
- `npm run db:generate` - Generate new Drizzle ORM migrations
- `npm run db:migrate` - Apply database migrations
- `npm run db:seed` - Seed the database with initial data
- `npm run db:studio` - Open Drizzle Studio for database management

### Database Schema

The application uses **Drizzle ORM** with PostgreSQL. The main tables include:

- **seats** - Stores individual seat data including status, holds, and event associations
- **config** - Stores application configuration (feature flags, settings)

### Event Structure

The application supports hierarchical event relationships:

```
season
├── packageA
│   ├── event1
│   └── event2
└── packageB
    ├── event2
    └── event3
```

Changes to parent events can propagate down to child events, and vice versa.

## Project Structure

```
inventory-mgmt-tool-3/
├── db/
│   ├── config.js      # Database connection configuration
│   ├── index.js       # Drizzle ORM setup
│   ├── schema.js      # Database schema definitions
│   └── seed.js        # Database seeding script
├── drizzle/           # Migration SQL files
├── routes/
│   ├── api.js         # Main API endpoints
│   └── setup.js       # Setup/initialization routes
├── services/
│   └── propagation.js # Event propagation logic
├── js/
│   └── api.js         # Frontend API calls
├── studio_ui_images/  # UI assets
├── index.html         # Main application page
├── script.js          # Frontend JavaScript logic
├── styles.css         # Application styles
├── server.js          # Express server
└── package.json       # Dependencies and scripts
```

## API Endpoints

### Seat Management
- `GET /api/seats/:eventId` - Get all seats for an event
- `PATCH /api/seats/bulk` - Update multiple seats
- `POST /api/seats/:eventId/reset` - Reset all seats for an event

### Configuration
- `GET /api/config` - Get application configuration
- `PUT /api/config` - Update configuration

## Deployment

### Heroku

The application includes Heroku-specific files (`Procfile`, `setup-heroku.js`) for easy deployment:

1. Create a Heroku app:
```bash
heroku create your-app-name
```

2. Add PostgreSQL:
```bash
heroku addons:create heroku-postgresql:mini
```

3. Deploy:
```bash
git push heroku main
```

4. Run migrations and seed:
```bash
heroku run npm run db:migrate
heroku run npm run db:seed
```

## Troubleshooting

### Database Connection Issues

If you get database connection errors:
1. Verify PostgreSQL is running: `pg_isready`
2. Check your `DATABASE_URL` in `.env`
3. Ensure the database exists: `psql -l`

### Migration Issues

If migrations fail:
1. Check that PostgreSQL is accessible
2. Verify the `DATABASE_URL` format is correct
3. Try running migrations manually from the `drizzle/` folder

### Seed Data Issues

If seeding fails:
1. Ensure migrations have been run first
2. Check database permissions
3. Review the console output for specific errors

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

[Add your license here]

## Support

[Add contact information or support links here]
