# MERN App - Clean Full-Stack Dashboard

A clean, minimal full-stack MERN application with authentication, role-based access, and a modern dashboard.

## Features

- 🔐 JWT-based authentication (email/password)
- 👥 Role-based access control (admin/user)
- 📊 Dashboard with sidebar and topbar
- 📋 Employee data table with search and pagination
- 👤 User management (admin only)
- 🎨 Clean, responsive UI with Tailwind CSS
- 🔒 Production-ready security features

## Tech Stack

- **Backend**: Node.js, Express, MongoDB, Mongoose
- **Frontend**: React, React Router, Tailwind CSS
- **Authentication**: JWT, bcrypt
- **Security**: Helmet, CORS, Rate limiting

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)

## Setup Instructions

### 1. Install Dependencies

```bash
npm run install-all
```

### 2. MongoDB Setup

#### Option A: Local MongoDB
1. Install MongoDB Community Server from [mongodb.com](https://www.mongodb.com/try/download/community)
2. Start MongoDB service:
   ```bash
   # Windows
   net start MongoDB
   
   # macOS/Linux
   sudo systemctl start mongod
   ```

#### Option B: MongoDB Atlas (Cloud)
1. Create a free account at [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Create a cluster and get your connection string
3. Update `server/.env` with your MongoDB Atlas URI

### 3. Environment Configuration

Create a `.env` file in the `server` directory:

```bash
cp server/env.example server/.env
```

Edit `server/.env`:
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/mern-app
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=7d
```

### 4. Run the Application

```bash
# Development (both frontend and backend)
npm run dev

# Or run separately:
npm run server  # Backend only
npm run client  # Frontend only
```

The app will be available at:
- Frontend: http://localhost:3000
- Backend: http://localhost:5000

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user profile

### Users (Admin only)
- `GET /api/users` - Get all users
- `PUT /api/users/:id/role` - Update user role
- `PUT /api/users/:id/status` - Toggle user status

### Data
- `GET /api/data/employees` - Get employee data (with pagination/search)
- `GET /api/data/departments` - Get unique departments
- `GET /api/data/stats` - Get employee statistics

## Default Users

After registration, users start with the `user` role. To create an admin:

1. Register a new user
2. Manually update the user's role in MongoDB:
   ```javascript
   db.users.updateOne(
     { email: "your-email@example.com" },
     { $set: { role: "admin" } }
   )
   ```

## Project Structure

```
mern-app/
├── client/                 # React frontend
│   ├── src/
│   │   ├── contexts/      # Auth context
│   │   ├── pages/         # React components
│   │   └── ...
├── server/                 # Node.js backend
│   ├── middleware/        # Auth middleware
│   ├── models/           # Mongoose models
│   ├── routes/           # API routes
│   └── ...
└── package.json
```

## Development

### Adding New Features
- Backend: Add routes in `server/routes/`
- Frontend: Add pages in `client/src/pages/`
- Styling: Use Tailwind CSS classes

### Security Notes
- Change `JWT_SECRET` in production
- Use environment variables for sensitive data
- Enable HTTPS in production
- Set up proper CORS origins

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running: `mongod --version`
- Check connection string in `.env`
- Try MongoDB Atlas for cloud hosting

### Port Issues
- Change ports in `.env` if 3000/5000 are in use
- Update CORS origins if using different ports

### Build Issues
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Check Node.js version compatibility

## License

MIT 

---

**Built by Falak Thackar**

I’m a full stack developer who builds clean, working products using React, Node.js, MongoDB, and React Native.  
Open to remote/hybrid roles and freelance MVP builds.

👉 [LinkedIn](https://linkedin.com/in/falakthackar) | [Email](mailto:falakthackar@gmail.com)
