# Todo Full-Stack Web Application

A modern multi-user todo application built with Next.js, FastAPI, and Neon PostgreSQL, featuring authentication with Better Auth and JWT tokens.

## 🚀 Technology Stack

| Layer      | Technology                    |
|------------|-------------------------------|
| Frontend   | Next.js 16+ (App Router)      |
| Backend    | Python FastAPI                |
| ORM        | SQLModel                      |
| Database   | Neon Serverless PostgreSQL    |
| Auth       | Better Auth (JWT tokens)      |

## 📁 Project Structure

```
todo-app/
├── backend/                  # Python FastAPI application
│   ├── app/
│   │   ├── api/             # API routes
│   │   ├── models/          # SQLModel models
│   │   ├── services/        # Business logic
│   │   └── auth/            # JWT validation
│   └── requirements.txt
├── frontend/                 # Next.js 16+ App Router
│   ├── app/
│   │   ├── (auth)/          # Auth pages (login, signup)
│   │   ├── dashboard/       # Protected todo pages
│   │   └── api/auth/        # Better Auth API routes
│   ├── components/
│   │   ├── auth/            # Authentication components
│   │   ├── tasks/           # Task management components
│   │   └── ui/              # Reusable UI components
│   ├── lib/                 # Utility functions
│   ├── types/               # TypeScript type definitions
│   └── middleware.ts        # Route protection middleware
├── specs/                    # Feature specifications
├── history/                  # PHRs and ADRs
└── .specify/                 # SpecKit Plus config
```

## 🛠️ Prerequisites

- Node.js (v18 or higher)
- Python (v3.9 or higher)
- PostgreSQL (or access to Neon Serverless PostgreSQL)
- Git

## 📋 Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd todo-app
```

### 2. Backend Setup

Navigate to the backend directory and set up the Python environment:

```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

#### Environment Variables for Backend

Create a `.env` file in the `backend/` directory:

```env
DATABASE_URL=postgresql://username:password@localhost:5432/todo_app
JWT_SECRET=your-super-secret-jwt-key-here
ALLOWED_ORIGINS=http://localhost:3000
```

#### Initialize Database

```bash
# Run database migrations
python -m alembic upgrade head
```

#### Start Backend Server

```bash
uvicorn app.main:app --reload --port 8000
```

The backend will be available at `http://localhost:8000`.

### 3. Frontend Setup

Open a new terminal and navigate to the frontend directory:

```bash
cd frontend
npm install
```

#### Environment Variables for Frontend

Create a `.env.local` file in the `frontend/` directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
BETTER_AUTH_SECRET=your-better-auth-secret-here
BETTER_AUTH_URL=http://localhost:8000
DATABASE_URL=postgresql://username:password@localhost:5432/todo_app
```

#### Start Frontend Development Server

```bash
npm run dev
```

The frontend will be available at `http://localhost:3000`.

## 🚀 Running the Application

### Method 1: Separate Terminals (Recommended)

1. **Start Backend**:
   ```bash
   cd backend
   uvicorn app.main:app --reload --port 8000
   ```

2. **Start Frontend**:
   ```bash
   cd frontend
   npm run dev
   ```

### Method 2: Using Concurrently (if configured)

If you have a script to run both simultaneously:

```bash
# From project root
npm run dev:both
```

## 🧩 Features

### Authentication
- User registration with email and password
- Secure login/logout functionality
- JWT-based session management
- Protected routes with automatic redirects

### Task Management
- Create new tasks with title and description
- View all tasks assigned to the user
- Mark tasks as complete/incomplete
- Edit existing tasks
- Delete tasks with confirmation
- Responsive design for all device sizes

### Security
- Password hashing and secure storage
- JWT token validation on every request
- User data isolation (users only see their own tasks)
- CSRF protection
- Input validation and sanitization

## 🔧 Development

### Adding New Features

1. Follow the Spec-Driven Development workflow:
   - Create a new spec in `specs/`
   - Generate a plan with `/sp.plan`
   - Break into tasks with `/sp.tasks`
   - Implement with `/sp.implement`

2. Create new API endpoints in `backend/app/api/`
3. Add new UI components in `frontend/components/`
4. Update type definitions in `frontend/types/`

### Database Migrations

When changing the database schema:

```bash
# Backend directory
cd backend
alembic revision --autogenerate -m "Description of changes"
alembic upgrade head
```

### Environment Variables

Both frontend and backend require environment variables for proper operation:

**Backend (.env)**:
- `DATABASE_URL`: PostgreSQL connection string
- `JWT_SECRET`: Secret key for JWT signing
- `ALLOWED_ORIGINS`: CORS origins

**Frontend (.env.local)**:
- `NEXT_PUBLIC_API_URL`: Backend API URL
- `BETTER_AUTH_SECRET`: Better Auth secret
- `BETTER_AUTH_URL`: Better Auth URL
- `DATABASE_URL`: Same as backend

## 🧪 Testing

### Backend Tests

```bash
cd backend
pytest
```

### Frontend Tests

```bash
cd frontend
npm run test
```

## 🚢 Deployment

### Backend Deployment
- Deploy to platforms like Heroku, Railway, or AWS
- Ensure environment variables are configured
- Set up database connection for production

### Frontend Deployment
- Deploy to Vercel, Netlify, or similar
- Configure environment variables
- Ensure API URL points to production backend

## 🐛 Troubleshooting

### Common Issues

1. **Database Connection Issues**:
   - Verify `DATABASE_URL` is correct
   - Ensure database server is running
   - Check firewall settings

2. **Authentication Issues**:
   - Verify `BETTER_AUTH_SECRET` matches between frontend and backend
   - Check that both apps are running on correct ports
   - Ensure CORS settings allow communication

3. **API Communication Issues**:
   - Verify `NEXT_PUBLIC_API_URL` points to running backend
   - Check that backend is accepting requests from frontend origin

### Logs

- Backend: Check terminal output from `uvicorn`
- Frontend: Check browser console and terminal output
- Database: Check PostgreSQL logs if applicable

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Commit your changes (`git commit -m 'Add amazing feature'`)
5. Push to the branch (`git push origin feature/amazing-feature`)
6. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.