# Claude Code Configuration

This file contains configuration and helpful information for Claude Code when working with this project.

## Project Overview
ECourt Analytics Notification System - A full-stack web application for court case analytics and notifications.

## Project Structure
- `frontend/` - React + Vite frontend application with Tailwind CSS
  - `src/components/` - Reusable UI components (DashboardCard, Navbar, Sidebar)
  - `src/pages/` - Application pages (Dashboard, Notifications, Reports, Search, Settings)
  - `src/layouts/` - Layout components (MainLayout)
  - `src/assets/` - Static assets
- `backend/` - Backend server application (currently empty, needs setup)

## Frontend Technology Stack
- **Framework**: React 18.3.1
- **Build Tool**: Vite 5.4.10
- **Styling**: Tailwind CSS 3.4.13
- **Routing**: React Router DOM 6.23.1
- **Linting**: ESLint 9.33.0

## Common Commands

### Frontend Commands
```bash
# Development
cd frontend && npm run dev

# Build for production
cd frontend && npm run build

# Linting
cd frontend && npm run lint

# Preview production build
cd frontend && npm run preview

# Install dependencies
cd frontend && npm install
```

### Backend Commands
```bash
# Install dependencies
cd backend && npm install

# Start development server (requires MongoDB)
cd backend && npm run dev

# Seed database with sample data (after MongoDB is running)
cd backend && node seedData.js
```

## Development Setup

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local installation or MongoDB Atlas)

### Frontend Setup
1. Navigate to frontend directory: `cd frontend`
2. Install dependencies: `npm install`
3. Start development server: `npm run dev`
4. Open browser to `http://localhost:5173`

### Backend Setup
1. Navigate to backend directory: `cd backend`
2. Install dependencies: `npm install`
3. Setup MongoDB:
   - **Option 1 (Local):** Install MongoDB locally and start service
   - **Option 2 (Atlas):** Create MongoDB Atlas account and update `MONGODB_URI` in `.env`
4. Update `.env` file with your MongoDB connection string
5. Start backend server: `npm run dev`
6. Seed database with sample data: `node seedData.js`
7. Backend runs on `http://localhost:5000`

### Full Stack Testing
1. Start both frontend and backend servers
2. Open `http://localhost:5173/notifications`
3. Test CRUD operations on notifications

## Key Features (Based on Components)
- Dashboard with analytics cards
- Court notifications system
- Case reports and analytics
- Search functionality
- User settings
- Responsive navigation with sidebar

## Notes
- Frontend is fully set up with modern React stack
- Backend directory exists but needs implementation
- Uses Vite for fast development and building
- Configured with ESLint for code quality
- Current branch: main
- Git repository is initialized