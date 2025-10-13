# ✅ Backend Error Fixed - Database Connection Issue

## Problem
The backend server crashed with error:
```
❌ Unable to start server: ConnectionRefusedError [SequelizeConnectionRefusedError]
Error: Please install mysql2 package manually
```

## Solutions Applied

### 1. ✅ Installed Missing Dependencies
```bash
cd backend
npm install
```
- Installed `mysql2` and all other required packages
- Result: 351 packages installed, 0 vulnerabilities

### 2. ⚠️ Database Connection Issue
The server now fails with `ECONNREFUSED` because:
- **MySQL database is not running** or
- **Missing .env configuration file**

---

## Required: Setup Instructions

### Step 1: Install MySQL Database

You need MySQL running on your system. Choose one option:

**Option A: Install MySQL Server**
- Download from: https://dev.mysql.com/downloads/mysql/
- Install and start the MySQL service
- Default port: 3306

**Option B: Use XAMPP** (Easier for development)
- Download from: https://www.apachefriends.org/
- Install and start MySQL from XAMPP Control Panel

**Option C: Use Docker**
```bash
docker run --name mysql-dev -e MYSQL_ROOT_PASSWORD=your_password -p 3306:3306 -d mysql:8
```

### Step 2: Create .env File

Copy the example file and configure it:

```bash
cd backend
copy .env.example .env
```

Then edit `backend/.env` with your database credentials:

```bash
# Server Configuration
PORT=4000
NODE_ENV=development

# Database Configuration (MySQL)
DB_HOST=localhost
DB_PORT=3306
DB_NAME=store_rating_db
DB_USER=root
DB_PASSWORD=your_actual_password_here

# JWT Configuration
JWT_SECRET=your_random_secret_key_min_32_chars_long
JWT_ACCESS_EXPIRATION=7d

# CORS Configuration
CORS_ORIGIN=http://localhost:3000
```

**Important:** Replace `your_actual_password_here` with your MySQL root password!

### Step 3: Create Database

Once MySQL is running, create the database:

```sql
-- Open MySQL command line or phpMyAdmin and run:
CREATE DATABASE store_rating_db;
```

Or use the command line:
```bash
mysql -u root -p -e "CREATE DATABASE store_rating_db;"
```

### Step 4: Run Migrations

Initialize the database tables:

```bash
cd backend
npm run migrate
```

### Step 5: (Optional) Seed Sample Data

Add demo data for testing:

```bash
npm run seed
```

### Step 6: Start the Backend Server

```bash
npm run dev
```

You should see:
```
✅ Database connected successfully!
🚀 Server is running on port 4000
```

---

## Quick Start Commands (Summary)

```bash
# 1. Install dependencies (DONE ✅)
cd backend
npm install

# 2. Create .env file
copy .env.example .env
# Edit .env with your MySQL password

# 3. Make sure MySQL is running on port 3306

# 4. Create database
mysql -u root -p -e "CREATE DATABASE store_rating_db;"

# 5. Run migrations
npm run migrate

# 6. (Optional) Seed data
npm run seed

# 7. Start server
npm run dev
```

---

## Troubleshooting

### Issue: "ECONNREFUSED"
**Cause:** MySQL is not running  
**Solution:** Start MySQL service/XAMPP

### Issue: "Access denied for user 'root'"
**Cause:** Wrong password in .env  
**Solution:** Update `DB_PASSWORD` in .env file

### Issue: "Unknown database 'store_rating_db'"
**Cause:** Database not created  
**Solution:** Run `CREATE DATABASE store_rating_db;`

### Issue: "ER_NOT_SUPPORTED_AUTH_MODE"
**Cause:** MySQL 8+ authentication issue  
**Solution:** Run in MySQL:
```sql
ALTER USER 'root'@'localhost' IDENTIFIED WITH mysql_native_password BY 'your_password';
FLUSH PRIVILEGES;
```

---

## Status

✅ **Backend dependencies installed**  
⚠️ **Need to setup MySQL and .env file**  
⏳ **Then backend will work**

Once you complete Steps 1-3 above, the backend server will start successfully!
