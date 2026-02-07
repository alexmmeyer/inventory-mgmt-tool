# Setup Instructions for Inventory Management Tool

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (version 18.x or higher) - [Download here](https://nodejs.org/)
- **PostgreSQL** (version 12 or higher) - [Download here](https://www.postgresql.org/download/)
- **Git** - [Download here](https://git-scm.com/downloads)

## Option 1: Clone the Repository (Read-Only)

Use this option if you just want to run the project locally without contributing changes back.

```bash
# Clone the repository
git clone https://github.com/alexmmeyer/inventory-mgmt-tool.git
cd inventory-mgmt-tool
```

## Option 2: Fork the Repository (Recommended for Development)

Use this option if you want to make changes and potentially contribute back.

### Step 1: Fork on GitHub
1. Go to https://github.com/alexmmeyer/inventory-mgmt-tool
2. Click the **"Fork"** button in the top-right corner
3. This creates a copy under your GitHub account

### Step 2: Clone Your Fork
```bash
# Replace YOUR_USERNAME with your GitHub username
git clone https://github.com/YOUR_USERNAME/inventory-mgmt-tool.git
cd inventory-mgmt-tool
```

### Step 3: Add Upstream Remote (to sync with original)
```bash
git remote add upstream https://github.com/alexmmeyer/inventory-mgmt-tool.git
```

---

## Setup Steps (Both Options)

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy the example environment file:

```bash
cp .env.example .env
```

Edit the `.env` file with your database credentials:

```bash
# Example for local PostgreSQL
DATABASE_URL=postgresql://postgres:yourpassword@localhost:5432/inventory_mgmt
PORT=3000
NODE_ENV=development
```

**Note:** Replace `yourpassword` with your actual PostgreSQL password.

### 3. Create the Database

Create a new PostgreSQL database:

```bash
# Option A: Using createdb command
createdb inventory_mgmt

# Option B: Using psql
psql -U postgres -c "CREATE DATABASE inventory_mgmt;"
```

### 4. Run Database Migrations

Apply the database schema (creates tables):

```bash
npm run db:migrate
```

This creates the necessary tables: `seats`, `config`, etc.

### 5. Seed Initial Data

Populate the database with starter seat map data:

```bash
npm run db:seed
```

This creates:
- ✅ **6 events**: season, packageA, packageB, event1, event2, event3
- ✅ **4 sections**: 101, 102, 103, 104
- ✅ **5 rows per section**: A, B, C, D, E
- ✅ **5 seats per row**: 1, 2, 3, 4, 5
- ✅ **Total: 600 seats** (100 per event)

### 6. Start the Application

```bash
npm start
```

The application will be running at: **http://localhost:3000**

---

## Verify Installation

1. Open your browser to http://localhost:3000
2. You should see the seat inventory management interface
3. Switch between different events using the dropdown (season, packageA, packageB, etc.)
4. You should see the seat map with all sections loaded

---

## Available Commands

| Command | Description |
|---------|-------------|
| `npm start` | Start the server |
| `npm run db:migrate` | Run database migrations |
| `npm run db:seed` | Seed the database with initial data |
| `npm run db:studio` | Open Drizzle Studio (database GUI) |

---

## Troubleshooting

### Database Connection Error

**Problem:** `ERROR: DATABASE_URL environment variable is not set!`

**Solution:** Make sure you created the `.env` file and set the `DATABASE_URL` variable.

---

### PostgreSQL Connection Refused

**Problem:** `Error: connect ECONNREFUSED 127.0.0.1:5432`

**Solution:** 
1. Check if PostgreSQL is running: `pg_isready`
2. Start PostgreSQL if needed:
   - **macOS (Homebrew):** `brew services start postgresql`
   - **Linux:** `sudo systemctl start postgresql`
   - **Windows:** Start from Services or pgAdmin

---

### Migration Fails

**Problem:** Migration command fails or tables don't exist

**Solution:**
1. Verify database exists: `psql -l | grep inventory_mgmt`
2. Check PostgreSQL version: `psql --version` (must be 12+)
3. Verify DATABASE_URL format in `.env`

---

### Seed Script Fails

**Problem:** Seed script throws errors

**Solution:**
1. Make sure migrations ran successfully first
2. Check that the database is accessible
3. Run seed again: `npm run db:seed` (it clears and re-seeds)

---

## For Fork Contributors

### Keep Your Fork Up-to-Date

```bash
# Fetch latest changes from original repository
git fetch upstream

# Merge changes into your main branch
git checkout main
git merge upstream/main

# Push to your fork
git push origin main
```

### Submit Changes

1. Create a new branch: `git checkout -b feature/your-feature-name`
2. Make your changes
3. Commit: `git commit -m "Description of changes"`
4. Push to your fork: `git push origin feature/your-feature-name`
5. Go to GitHub and create a Pull Request

---

## Need Help?

- Review the main [README.md](README.md) for project architecture details
- Check the [API documentation](README.md#api-endpoints) in the README
- Contact the repository maintainer: https://github.com/alexmmeyer

---

**You're all set! Happy coding! 🚀**
