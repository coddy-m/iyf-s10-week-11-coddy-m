# Week 11: CommunityHub API — Database Integration & Authentication

## Author
- **Name:** Your Full Name
- **GitHub:** [@MaisoriKitayama](https://github.com/MaisoriKitayama)
- **Date:** April 27, 2026

## Project Description
This week I connected my CommunityHub API to a real MongoDB database and implemented full user authentication using JWT tokens. The API now has persistent data storage, user accounts with password hashing, and protected routes with role-based authorization.

## Technologies Used
- Node.js
- Express.js
- MongoDB (MongoDB Atlas)
- Mongoose ODM
- JSON Web Tokens (JWT)
- bcryptjs (Password Hashing)
- dotenv (Environment Variables)
- nodemon (Development)

## Features
- **MongoDB Database Connection** — Persistent data storage via MongoDB Atlas cloud cluster
- **User Registration** — Secure signup with email validation, unique username enforcement, and bcrypt password hashing
- **User Login** — JWT-based authentication with token generation and expiration
- **Protected Routes** — Middleware that verifies Bearer tokens and attaches authenticated users to requests
- **Role-Based Authorization** — Users can only edit/delete their own posts; admins can manage any post
- **CRUD Operations** — Full Create, Read, Update, Delete for posts and comments with pagination and search
- **Data Relationships** — Posts linked to Users via ObjectId references; Comments linked to Posts and Users
- **Text Search** — MongoDB text indexing for searching posts by title and content
- **Daily Challenges** — 5 standalone mini-apps demonstrating each concept incrementally

## How to Run

### Main Application
1. Clone this repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file (copy from `.env.example`) and add your MongoDB Atlas URI:
   ```env
   PORT=3000
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/community-hub?retryWrites=true&w=majority
   JWT_SECRET=your-super-secret-key
   JWT_EXPIRES_IN=7d
   ```
4. Start the server:
   ```bash
   npm run dev
   ```
5. The API will be running at `http://localhost:3000`

### Daily Challenges
Each daily challenge is a standalone app inside the `daily-challenges/` folder:
```bash
cd daily-challenges/day1-connect-mongodb
npm install
npm run dev
```

## API Endpoints

### Authentication
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Register a new user | No |
| POST | `/api/auth/login` | Login and receive JWT | No |
| GET | `/api/auth/me` | Get current logged-in user | Yes |

### Users
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/users/me` | Get current user profile | Yes |
| PUT | `/api/users/me` | Update user profile | Yes |
| GET | `/api/users/:id/posts` | Get all posts by a specific user | No |

### Posts
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/posts` | Get all posts (paginated, sortable, searchable) | No |
| GET | `/api/posts/:id` | Get a single post with comments | No |
| POST | `/api/posts` | Create a new post | Yes |
| PUT | `/api/posts/:id` | Update a post (owner or admin only) | Yes |
| DELETE | `/api/posts/:id` | Delete a post (owner or admin only) | Yes |
| POST | `/api/posts/:id/like` | Like a post | Yes |
| DELETE | `/api/posts/:id/force` | Force delete any post (admin only) | Yes |

### Comments
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/posts/:postId/comments` | Get comments for a post | No |
| POST | `/api/posts/:postId/comments` | Add a comment to a post | Yes |
| DELETE | `/api/posts/:postId/comments/:commentId` | Delete a comment (owner or admin only) | Yes |

### Test Route
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/test` | Database connection health check |

## Lessons Learned
- How to connect an Express app to MongoDB using Mongoose
- How to design Mongoose schemas with validation rules, indexes, and virtual fields
- How to hash passwords securely with bcryptjs before saving to the database
- How to generate and verify JWT tokens for stateless authentication
- How to build middleware that protects routes and restricts access based on user roles
- How to implement pagination, sorting, and text search in MongoDB queries
- How to establish relationships between collections using MongoDB references (`ref`) and `populate()`

## Challenges Faced
- **MongoDB Connection Errors** — Initially encountered `ECONNREFUSED` and `querySrv` DNS errors because the `.env` file contained placeholder values. Solved by copying the correct MongoDB Atlas connection string and ensuring the `.env` file was saved before restarting the server.
- **Empty/Corrupted package.json** — Accidentally created empty `package.json` files while setting up the daily challenges folder. Solved by regenerating all files via a zip archive and carefully extracting them.
- **JWT Token Verification** — Had to ensure the `Authorization` header was correctly formatted as `Bearer <token>` and handle different error types (`JsonWebTokenError`, `TokenExpiredError`) gracefully.
- **Authorization Logic** — Implementing the logic so users can only edit their own posts while admins can edit any post required careful comparison of `ObjectId` strings and proper error messaging.

## Screenshots (optional)
*Add screenshots of your API tests in Postman, terminal output, or MongoDB Atlas dashboard here.*

## Live Demo (if deployed)
*Add your deployed Render/Railway/Heroku URL here if applicable.*

---

## Repository Name
`iyf-s10-week-11-MaisoriKitayama`
