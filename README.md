# 🏪 StoreRating Platform# 🏪 Store Rating Platform# 🏪 Store Rating Platform



> **A production-ready full-stack store rating platform with modern UI/UX, role-based access control, and comprehensive features**



![React](https://img.shields.io/badge/React-18.x-blue?logo=react)> **Production-ready full-stack application with comprehensive testing and modern architecture**A comprehensive full-stack application for managing stores and ratings with role-based access control, built with modern technologies and production-ready architecture.

![Node.js](https://img.shields.io/badge/Node.js-18.x-green?logo=node.js)

![PostgreSQL](https://img.shields.io/badge/PostgreSQL-14.x-blue?logo=postgresql)

![Redis](https://img.shields.io/badge/Redis-7.x-red?logo=redis)

![Docker](https://img.shields.io/badge/Docker-Ready-blue?logo=docker)## 📋 Table of Contents## ✨ Features



---- [Overview](#overview)



## 📋 Table of Contents- [Architecture](#architecture)- **Authentication & Authorization**



- [Overview](#-overview)- [Features](#features)  - 🔐 JWT-based authentication with access & refresh tokens

- [Features](#-features)

- [Tech Stack](#-tech-stack)- [Tech Stack](#tech-stack)  - � Password hashing with bcrypt

- [Quick Start](#-quick-start)

- [Project Structure](#-project-structure)- [Quick Start](#quick-start)  - �👥 Role-based access control (Admin, User, Store Owner)

- [API Documentation](#-api-documentation)

- [Testing](#-testing)- [Development](#development)

- [Deployment](#-deployment)

- [Testing](#testing)- **User Management**

---

- [API Documentation](#api-documentation)  - ✏️ Complete CRUD operations

## 🎯 Overview

- [Project Structure](#project-structure)  - 👤 Profile management

StoreRating is a modern, full-stack platform that enables users to discover stores, share reviews, and help businesses grow through authentic customer feedback. Built with cutting-edge technologies and featuring a stunning glass-morphism UI with smooth animations.

  - 🔑 Password change functionality

### ✨ Key Highlights

---

- 🎨 **Premium UI/UX** - Glass morphism design with Framer Motion animations

- 🔐 **Secure Authentication** - JWT tokens with refresh token mechanism- **Store Management**

- 👥 **Role-Based Access** - Admin, Store Owner, and User roles

- ⭐ **Rating System** - 5-star ratings with comments## 🎯 Overview  - 🏪 Full store CRUD operations

- 📊 **Analytics Dashboard** - Real-time metrics for store owners

- 🚀 **Production Ready** - Docker support, Redis caching, comprehensive testing  - 👨‍💼 Store owner assignment



---A comprehensive store rating platform allowing users to browse stores, submit ratings, and manage store information. Built with modern technologies and production-grade testing.  - � Search and filtering capabilities



## ✨ Features



### 🔐 Authentication & Authorization### 🏆 Project Status: **95% Production-Ready**- **Rating System**

- JWT-based authentication with access & refresh tokens

- Password hashing with bcrypt (10 rounds)  - ⭐ 1-5 star ratings with visual stars

- Role-based access control (System Admin, Store Owner, Normal User)

- Secure password reset functionality**✅ Completed:**  - 💬 Comment support



### 👥 User Management- Backend API with 65% test coverage (60+ tests)  - 🔄 One rating per user per store (upsert allowed)

- Complete CRUD operations for users

- Profile management with address- Frontend with Cypress E2E testing (27+ tests)    - � Average rating calculation

- Password change with old password verification

- User search and filtering- Modern UX with advanced filters & animations



### 🏪 Store Management- Owner dashboard with analytics charts- **Performance & Optimization**

- Full store CRUD operations

- Store owner assignment- Admin panel for complete system management  - ⚡ Redis caching for dashboard metrics

- Search and filtering capabilities

- Logo URL support- Docker deployment configuration  - 📄 Pagination for large datasets

- Average rating calculation

- Comprehensive documentation  - � Optimized database queries

### ⭐ Rating System

- 1-5 star ratings with visual star display

- Comment/review support

- One rating per user per store (upsert mechanism)---- **Developer Experience**

- Rating distribution analytics

- Real-time average rating calculation  - �📝 Comprehensive API documentation (Swagger)



### 📊 Admin Dashboard## 🏗️ Architecture  - 🧪 Unit & integration tests

- User management (create, update, delete)

- Store management with owner assignment  - 🐳 Docker support

- System metrics and analytics

- Users by role statistics```  - 🔄 CI/CD pipeline with GitHub Actions

- Premium animated UI with gradient cards

┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐  - 💅 ESLint & Prettier configuration

### 🏪 Store Owner Dashboard

- View all owned stores│   Frontend      │    │    Backend      │    │   Database      │

- Rating statistics and analytics

- Customer reviews and ratings│   React/Vite    │◄──►│  Node.js/Express│◄──►│ SQLite/PostgreSQL│## 🛠️ Tech Stack

- Rating distribution charts

- Average rating display│   TailwindCSS   │    │   JWT Auth      │    │   Sequelize     │



### 👤 User Dashboard└─────────────────┘    └─────────────────┘    └─────────────────┘### Backend

- Browse all stores with search/filter

- Submit and update ratings                                │- **Runtime:** Node.js 18+

- View store details and ratings

- Advanced filtering (by rating, name, date)                       ┌─────────────────┐- **Framework:** Express.js

- Pagination support

                       │     Cache       │- **Database:** PostgreSQL 14+ with Sequelize ORM

---

                       │ Redis/MockRedis │- **Caching:** Redis 6+

## 🛠 Tech Stack

                       └─────────────────┘- **Authentication:** JWT & bcrypt

### Frontend

- **Framework:** React 18 with Vite```- **API Docs:** Swagger/OpenAPI

- **Styling:** TailwindCSS 3.x

- **Animations:** Framer Motion- **Testing:** Jest & Supertest

- **State Management:** React Context API

- **HTTP Client:** Axios**Key Architecture Decisions:**- **Code Quality:** ESLint & Prettier

- **Routing:** React Router v6

- **Notifications:** React Toastify- **SQLite for development** - No external dependencies

- **Testing:** Vitest + React Testing Library

- **E2E Testing:** Cypress- **PostgreSQL for production** - Scalable relational database### Frontend



### Backend- **MockRedis for development** - In-memory caching without Redis server- **Framework:** React 18 with Vite

- **Runtime:** Node.js 18.x

- **Framework:** Express.js- **JWT authentication** - Stateless auth with refresh tokens- **Styling:** TailwindCSS

- **Database:** PostgreSQL 14

- **ORM:** Sequelize- **Role-based authorization** - User, Owner, Admin roles- **HTTP Client:** Axios

- **Caching:** Redis

- **Authentication:** JWT (jsonwebtoken)- **Routing:** React Router v6

- **Validation:** express-validator

- **Security:** bcrypt, helmet, cors---- **Forms:** Formik & Yup validation

- **API Docs:** Swagger/OpenAPI

- **Testing:** Jest + Supertest- **Animations:** Framer Motion



### DevOps## ✨ Features- **Notifications:** React Toastify

- **Containerization:** Docker & Docker Compose

- **Web Server:** Nginx (production)- **Testing:** Vitest & React Testing Library

- **Environment:** dotenv

- **Process Manager:** PM2 (optional)### 🔐 Authentication & Authorization



---- **User Registration/Login** with JWT tokens### DevOps



## 🚀 Quick Start- **Role-based access** (User, Store Owner, System Admin)- **Containerization:** Docker & Docker Compose



### Prerequisites- **Password security** with bcrypt hashing- **CI/CD:** GitHub Actions

- Node.js 18.x or higher

- PostgreSQL 14 or higher- **Refresh token** mechanism for security- **Code Quality:** ESLint, Prettier

- Redis 7.x or higher

- Docker & Docker Compose (optional)



### Option 1: Docker Setup (Recommended)### 🏪 Store Management## Prerequisites



1. **Clone the repository**- **Store CRUD operations** for owners

```bash

git clone https://github.com/ADITYA9456/Trustify.git- **Store browsing** with search and filtering- Node.js 18+

cd Trustify

```- **Store information** including contact details and images- PostgreSQL 14+



2. **Create environment files**- **Ownership validation** and access controls- Redis 6+

```bash

# Backend- Docker & Docker Compose (optional)

cp backend/.env.example backend/.env

### ⭐ Rating System

# Frontend  

cp frontend/.env.example frontend/.env- **1-5 star ratings** with validation## Setup Instructions

```

- **Upsert functionality** (update existing ratings)

3. **Start all services**

```bash- **Average rating calculation** with caching### Using Docker (Recommended)

docker-compose up -d

```- **User rating history** and management



4. **Access the application**1. Clone the repository

- Frontend: http://localhost:3001

- Backend API: http://localhost:3000### 📊 Admin Dashboard```bash

- API Docs: http://localhost:3000/api/docs

- **System metrics** and analyticsgit clone <repository-url>

### Option 2: Manual Setup

- **User management** (CRUD operations)cd <project-directory>

#### Backend Setup

- **Store oversight** and moderation```

1. **Install dependencies**

```bash- **Cached dashboard** for performance (120s TTL)

cd backend

npm install2. Create environment files

```

### 📈 Owner Analytics```bash

2. **Configure environment**

```bash- **Rating distribution charts** with Recharts# Backend

cp .env.example .env

# Edit .env with your database credentials- **Store performance metrics**cp backend/.env.example backend/.env

```

- **Customer feedback overview**

3. **Setup database**

```bash- **Interactive visualizations**# Frontend

# Create database

createdb store_rating_dbcp frontend/.env.example frontend/.env



# Run migrations### 🎨 Modern UX```

npm run migrate

- **Responsive design** with TailwindCSS

# Seed data (optional)

npm run seed- **Advanced filtering** (search, sort, pagination)3. Start all services

```

- **Loading states** and smooth animations```bash

4. **Start backend server**

```bash- **Error handling** with user-friendly messagesdocker-compose up -d

npm run dev

```- **Progressive enhancement** for better UX```



Backend will run on http://localhost:3000



#### Frontend Setup---4. Run migrations and seeders



1. **Install dependencies**```bash

```bash

cd frontend## 🛠️ Tech Stackdocker-compose exec backend npm run migrate

npm install

```docker-compose exec backend npm run seed



2. **Configure environment**### Frontend```

```bash

cp .env.example .env- **Framework:** React 18 with Vite

# Edit VITE_API_URL if needed

```- **Styling:** TailwindCSS with PostCSS5. Access the application



3. **Start development server**- **Charts:** Recharts for data visualization- Frontend: http://localhost:3000

```bash

npm run dev- **HTTP Client:** Axios for API communication- Backend API: http://localhost:4000

```

- **Testing:** Cypress for E2E testing- API Docs: http://localhost:4000/api/docs

Frontend will run on http://localhost:3001

- **Build:** Vite with HMR and optimizations

---

### Manual Setup

## 🔑 Default Login Credentials

### Backend

After seeding the database, use these credentials:

- **Runtime:** Node.js with Express.js#### Backend Setup

### System Admin

- **Email:** admin@example.com- **Database:** SQLite (dev) / PostgreSQL (prod)

- **Password:** Admin@123

- **ORM:** Sequelize with migrations1. Navigate to backend directory

### Store Owner

- **Email:** owner@example.com- **Authentication:** JWT with refresh tokens```bash

- **Password:** Owner@123

- **Caching:** Redis (prod) / MockRedis (dev)cd backend

### Normal User

- **Email:** user@example.com- **Validation:** Express-validator```

- **Password:** User@123

- **Testing:** Jest + Supertest (65% coverage)

---

- **Documentation:** Swagger/OpenAPI2. Install dependencies

## 📁 Project Structure

```bash

```

store-rating-platform/### DevOpsnpm install

├── backend/

│   ├── src/- **Containerization:** Docker & Docker Compose```

│   │   ├── config/          # Configuration files

│   │   ├── controllers/     # Route controllers- **Environment:** Multi-stage development setup

│   │   ├── middlewares/     # Custom middlewares

│   │   ├── models/          # Sequelize models- **Process Manager:** PM2 for production3. Create `.env` file (copy from `.env.example`)

│   │   ├── routes/          # API routes

│   │   ├── services/        # Business logic- **Security:** Helmet.js, CORS, rate limiting```bash

│   │   ├── utils/           # Utility functions

│   │   ├── app.js          # Express app setup- **Monitoring:** Morgan logging, error trackingcp .env.example .env

│   │   └── server.js       # Server entry point

│   ├── migrations/         # Database migrations```

│   ├── seeders/           # Database seeders

│   ├── tests/             # Test files---

│   └── package.json

│4. Update database credentials in `.env`

├── frontend/

│   ├── src/## 🚀 Quick Start

│   │   ├── components/     # Reusable components

│   │   ├── pages/         # Page components5. Run migrations

│   │   │   ├── admin/     # Admin dashboard

│   │   │   ├── owner/     # Store owner dashboard### Prerequisites```bash

│   │   │   └── user/      # User dashboard

│   │   ├── hooks/         # Custom React hooks- Node.js 18+ npm run migrate

│   │   ├── services/      # API services

│   │   ├── styles/        # Global styles- npm or yarn```

│   │   └── main.jsx       # App entry point

│   ├── tests/            # Test files- Git

│   ├── cypress/          # E2E tests

│   └── package.json6. Run seeders (creates default users)

│

├── docker-compose.yml    # Docker composition### 1. Clone Repository```bash

└── README.md            # This file

``````bashnpm run seed



---git clone <your-repo-url>```



## 📚 API Documentationcd store-rating-platform



### Authentication Endpoints```7. Start the server



#### Register User```bash

```http

POST /api/auth/signup### 2. Backend Setupnpm run dev

Content-Type: application/json

```bash```

{

  "name": "John Doe",cd backend

  "email": "john@example.com",

  "password": "Password@123",npm install#### Frontend Setup

  "role": "normal_user",

  "address": "123 Main St"cp .env.example .env

}

```npm run dev1. Navigate to frontend directory



#### Login``````bash

```http

POST /api/auth/logincd frontend

Content-Type: application/json

### 3. Frontend Setup```

{

  "email": "john@example.com",```bash

  "password": "Password@123"

}cd frontend2. Install dependencies

```

npm install```bash

#### Refresh Token

```httpnpm run devnpm install

POST /api/auth/refresh-token

Content-Type: application/json``````



{

  "refreshToken": "your-refresh-token"

}### 4. Access Application3. Create `.env` file

```

- **Frontend:** http://localhost:3001```bash

### Store Endpoints

- **Backend API:** http://localhost:4000cp .env.example .env

#### Get All Stores

```http- **API Docs:** http://localhost:4000/api/docs```

GET /api/stores?page=1&limit=10&search=store

Authorization: Bearer <access-token>

```

### 5. Test Account Requirements4. Start the development server

#### Create Store (Admin Only)

```httpCreate accounts with these validation rules:```bash

POST /api/admin/stores

Authorization: Bearer <access-token>- **Name:** 20-60 charactersnpm run dev

Content-Type: application/json

- **Password:** 8-16 chars, 1 uppercase, 1 special char```

{

  "name": "My Store",- **Roles:** `normal_user`, `store_owner`, `system_admin`

  "email": "store@example.com",

  "address": "456 Store Ave",## Default Users (After Seeding)

  "owner_id": 2

}---

```

### System Admin

### Rating Endpoints

## 🧪 Testing- Email: admin@example.com

#### Create/Update Rating

```http- Password: Admin@123

POST /api/user/ratings

Authorization: Bearer <access-token>### Backend Testing (65% Coverage)

Content-Type: application/json

```bash### Store Owner

{

  "store_id": 1,cd backend- Email: owner@example.com

  "rating": 5,

  "comment": "Excellent service!"npm test                    # Run all tests- Password: Owner@123

}

```npm run test:watch         # Watch mode



#### Get Store Ratingsnpm run test:coverage      # Coverage report### Normal User

```http

GET /api/owner/stores/1/ratings?page=1&limit=10```- Email: user@example.com

Authorization: Bearer <access-token>

```- Password: User@123



### Full API Documentation**Test Suites:**

Visit http://localhost:3000/api/docs for complete Swagger documentation.

- **auth.test.js** - Authentication flows (7 tests)## API Endpoints

---

- **user.test.js** - User management (5 tests)

## 🧪 Testing

- **store.test.js** - Store CRUD operations (15 tests)### Authentication

### Backend Tests

- **rating.test.js** - Rating system (12 tests)- `POST /api/auth/signup` - Register new user

```bash

cd backend- **admin.test.js** - Admin functionality (14 tests)- `POST /api/auth/login` - Login



# Run all tests- **cache.test.js** - Redis caching (8 tests)- `POST /api/auth/logout` - Logout

npm test

- `POST /api/auth/refresh` - Refresh access token

# Run tests with coverage

npm run test:coverage### Frontend E2E Testing (27 Tests)



# Run specific test file```bash### Admin Routes

npm test auth.test.js

```cd frontend- `GET /api/admin/dashboard` - Dashboard metrics



**Test Coverage:** 65%+ (60+ test cases)npm run test:e2e           # Interactive mode- `GET /api/admin/users` - List all users

- Authentication tests

- User management testsnpm run test:e2e:headless  # CI mode- `POST /api/admin/users` - Create user

- Store management tests

- Rating system tests```- `PUT /api/admin/users/:id` - Update user

- Authorization tests

- `DELETE /api/admin/users/:id` - Delete user

### Frontend Tests

**Test Coverage:**- `GET /api/admin/stores` - List all stores

```bash

cd frontend- **Authentication flows** - Login, signup, logout, validation- `POST /api/admin/stores` - Create store



# Unit tests- **Store browsing** - Search, filter, sort, pagination- `PUT /api/admin/stores/:id` - Update store

npm test

- **Rating system** - Create, update, delete ratings- `DELETE /api/admin/stores/:id` - Delete store

# E2E tests

npm run cypress:open- **Admin dashboard** - User/store management

```

### User Routes

**Test Coverage:**

- Component tests---- `GET /api/user/profile` - Get user profile

- Integration tests

- E2E user flows- `PUT /api/user/password` - Update password



---## 📚 API Documentation- `GET /api/user/stores` - Browse stores (search, sort, paginate)



## 🎨 UI/UX Features- `POST /api/user/ratings` - Rate a store



### Design System### Authentication Endpoints- `PUT /api/user/ratings/:id` - Update rating

- **Theme:** Dark mode with gradient accents

- **Colors:** Blue → Indigo → Purple gradients```

- **Glass Morphism:** backdrop-blur effects throughout

- **Animations:** Smooth Framer Motion animationsPOST /api/auth/signup      # User registration### Store Owner Routes

- **Responsive:** Mobile-first design

- **Icons:** Emoji-based icon systemPOST /api/auth/login       # User login  - `GET /api/owner/stores` - Get owned stores



### Key ComponentsPOST /api/auth/logout      # User logout- `GET /api/owner/stores/:id/ratings` - Get store ratings

- ⭐ **Animated Navbar** - Floating design with gradient effects

- 🎯 **Hero Section** - Parallax scrolling with gradient textPOST /api/auth/refresh     # Refresh access token- `GET /api/owner/stores/:id/average-rating` - Get average rating

- 💳 **Premium Cards** - 3D hover effects with glow

- 📊 **Rating Display** - Interactive star components```

- 🎭 **Modals** - Glass morphism with smooth transitions

- 🔄 **Loading States** - Skeleton screens with animations## Testing



### Page Animations### Store Endpoints

- Staggered element entrance

- Spring physics for smooth motion```### Backend Tests

- Hover lift effects

- Gradient glow on focusGET    /api/user/stores           # Browse stores (public)```bash

- Page transition animations

GET    /api/owner/stores          # Owner's storescd backend

---

POST   /api/owner/stores          # Create storenpm test

## 🚀 Deployment

PUT    /api/owner/stores/:id      # Update storenpm run test:coverage

### Docker Deployment

DELETE /api/owner/stores/:id      # Delete store```

1. **Build images**

```bash```

docker-compose build

```### Frontend Tests



2. **Start services**### Rating Endpoints```bash

```bash

docker-compose up -d```cd frontend

```

GET    /api/user/ratings          # User's ratingsnpm test

3. **Check logs**

```bashPOST   /api/user/ratings          # Create/update ratingnpm run test:coverage

docker-compose logs -f

```DELETE /api/user/ratings/:id      # Delete rating```



### Production Considerations```



#### Backend## Project Structure

- Set `NODE_ENV=production`

- Use strong JWT secrets### Admin Endpoints

- Configure PostgreSQL with proper credentials

- Setup Redis for caching``````

- Enable CORS for frontend domain

- Use PM2 for process managementGET    /api/admin/dashboard       # System metrics.



#### FrontendGET    /api/admin/users           # All users├── backend/

- Build production bundle: `npm run build`

- Serve with NginxPUT    /api/admin/users/:id       # Update user│   ├── src/

- Configure environment variables

- Enable gzip compressionDELETE /api/admin/users/:id       # Delete user│   │   ├── config/         # Database, Redis, JWT config

- Setup CDN for static assets

```│   │   ├── controllers/    # Route controllers

#### Database

- Regular backups│   │   ├── middlewares/    # Auth, validation, error handling

- Connection pooling

- Index optimization**Complete API documentation available at:** `/api/docs`│   │   ├── models/         # Sequelize models

- Query optimization

│   │   ├── routes/         # API routes

#### Security

- HTTPS/SSL certificates---│   │   ├── services/       # Business logic

- Rate limiting

- SQL injection prevention (Sequelize)│   │   └── utils/          # Helper functions

- XSS protection (helmet)

- CSRF tokens## 📁 Project Structure│   ├── tests/              # Jest tests



---│   ├── migrations/         # Database migrations



## 🔧 Environment Variables```│   ├── seeders/            # Database seeders



### Backend (.env)store-rating-platform/│   └── Dockerfile

```env

NODE_ENV=development├── backend/                    # Node.js API server├── frontend/

PORT=3000

│   ├── src/│   ├── src/

# Database

DB_HOST=localhost│   │   ├── config/            # Database, Redis, JWT config│   │   ├── components/     # Reusable components

DB_PORT=5432

DB_NAME=store_rating_db│   │   ├── controllers/       # Route handlers│   │   ├── pages/          # Page components

DB_USER=postgres

DB_PASSWORD=your_password│   │   ├── middlewares/       # Auth, validation, error handling│   │   ├── services/       # API services



# Redis│   │   ├── models/           # Sequelize models│   │   ├── hooks/          # Custom hooks

REDIS_HOST=localhost

REDIS_PORT=6379│   │   ├── routes/           # Express routes│   │   └── styles/         # Global styles



# JWT│   │   ├── services/         # Business logic│   ├── tests/              # React tests

JWT_SECRET=your_jwt_secret

JWT_REFRESH_SECRET=your_refresh_secret│   │   └── utils/            # Helpers and validations│   └── Dockerfile

JWT_EXPIRES_IN=15m

JWT_REFRESH_EXPIRES_IN=7d│   ├── tests/                # Jest test suites├── docker-compose.yml



# Frontend URL│   ├── migrations/           # Database migrations└── README.md

FRONTEND_URL=http://localhost:3001

```│   ├── seeders/             # Demo data```



### Frontend (.env)│   └── Dockerfile           # Container config

```env

VITE_API_URL=http://localhost:3000/api├── frontend/                  # React application## CI/CD

```

│   ├── src/

---

│   │   ├── components/       # Reusable UI componentsGitHub Actions workflow is configured for:

## 📊 Database Schema

│   │   ├── pages/           # Route components- Linting (ESLint, Prettier)

### Users Table

- id (PK)│   │   ├── hooks/           # Custom React hooks- Running tests

- name

- email (unique)│   │   ├── services/        # API client- Building Docker images

- password (hashed)

- role (enum)│   │   └── styles/          # CSS files

- address

- timestamps│   ├── cypress/             # E2E tests## Environment Variables



### Stores Table│   └── Dockerfile          # Container config

- id (PK)

- name├── docker-compose.yml       # Multi-service setup### Backend (.env)

- email

- address└── README.md               # This file- `PORT` - Server port

- logo_url

- owner_id (FK → users)```- `DATABASE_URL` - PostgreSQL connection string

- timestamps

- `JWT_SECRET` - JWT access token secret

### Ratings Table

- id (PK)---- `JWT_REFRESH_SECRET` - JWT refresh token secret

- user_id (FK → users)

- store_id (FK → stores)- `REDIS_URL` - Redis connection string

- rating (1-5)

- comment## 🔧 Development- `NODE_ENV` - Environment (development/production)

- timestamps

- **Unique constraint:** (user_id, store_id)



### RefreshTokens Table### Environment Variables### Frontend (.env)

- id (PK)

- token- `VITE_API_URL` - Backend API URL

- user_id (FK → users)

- expiryDate**Backend (.env):**

- timestamps

```env## License

---

NODE_ENV=development

## 🤝 Contributing

PORT=4000MIT

Contributions are welcome! Please follow these steps:

DB_DIALECT=sqlite

1. Fork the repository

2. Create a feature branch (`git checkout -b feature/AmazingFeature`)JWT_SECRET=your_jwt_secret## Support

3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)

4. Push to the branch (`git push origin feature/AmazingFeature`)JWT_REFRESH_SECRET=your_refresh_secret

5. Open a Pull Request

REDIS_URL=redis://localhost:6379For issues and questions, please open an issue in the repository.

---

```

## 📝 License

**Frontend (.env):**

This project is licensed under the MIT License - see the LICENSE file for details.```env

VITE_API_URL=http://localhost:4000/api

---```



## 👨‍💻 Author### Database Management

```bash

**ADITYA9456**# Run migrations

- GitHub: [@ADITYA9456](https://github.com/ADITYA9456)npm run migrate

- Repository: [Trustify](https://github.com/ADITYA9456/Trustify)

# Seed demo data  

---npm run seed



## 🙏 Acknowledgments# Rollback migration

npm run migrate:undo

- React Team for the amazing framework```

- TailwindCSS for utility-first CSS

- Framer Motion for smooth animations### Code Quality

- Sequelize Team for the excellent ORM```bash

- All contributors and supporters# Linting

npm run lint

---npm run lint:fix



## 📞 Support# Formatting

npm run format

If you have any questions or need help, please:```

- Open an issue on GitHub

- Check the API documentation at `/api/docs`---

- Review the test files for usage examples

## 🐳 Docker Deployment

---

### Development

**⭐ If you find this project helpful, please give it a star on GitHub!**```bash

docker-compose up -d

Made with ❤️ and ☕ by ADITYA9456```


### Production
```bash
docker-compose -f docker-compose.prod.yml up -d
```

**Services:**
- **Frontend:** Nginx + React build
- **Backend:** Node.js + Express
- **Database:** PostgreSQL
- **Cache:** Redis
- **Reverse Proxy:** Nginx

---

## 🎯 Performance Optimizations

### Backend
- **Redis caching** for dashboard metrics (120s TTL)
- **Rating average caching** (300s TTL)
- **Database indexing** on frequently queried fields
- **Pagination** for large datasets
- **Connection pooling** for database efficiency

### Frontend  
- **Code splitting** with dynamic imports
- **Image optimization** and lazy loading
- **Bundle optimization** with Vite
- **Caching strategies** for API responses
- **Progressive loading** for better UX

---

## 🔒 Security Features

- **JWT authentication** with secure refresh tokens
- **Password hashing** with bcrypt (10 rounds)
- **Input validation** with express-validator
- **SQL injection prevention** with Sequelize ORM
- **XSS protection** with Helmet.js
- **CORS configuration** for cross-origin requests
- **Rate limiting** for API endpoints
- **Environment variable protection**

---

## 📊 Monitoring & Analytics

### Application Metrics
- **Response times** and error rates
- **Database query performance**
- **Cache hit/miss ratios**
- **User engagement analytics**

### Logging
- **Structured logging** with Winston
- **Request/response logging** with Morgan
- **Error tracking** and alerting
- **Performance monitoring**

---

## 🚀 Deployment Options

### 1. Traditional VPS
- **PM2** process management
- **Nginx** reverse proxy
- **SSL/TLS** with Let's Encrypt
- **Database backup** strategies

### 2. Cloud Platforms
- **Heroku** - Easy deployment
- **AWS** - Scalable infrastructure  
- **Digital Ocean** - Cost-effective
- **Vercel** - Frontend hosting

### 3. Container Orchestration
- **Docker Swarm** - Simple clustering
- **Kubernetes** - Enterprise scaling
- **Docker Compose** - Multi-service

---

## 🤝 Contributing

### Development Workflow
1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

### Coding Standards
- **ESLint** for JavaScript linting
- **Prettier** for code formatting
- **Conventional Commits** for commit messages
- **Test coverage** minimum 60%

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

**Made with ❤️ for production-ready applications** 🚀