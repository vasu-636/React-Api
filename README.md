# React Redux Authentication App

A complete authentication system with role-based access control built with React, Redux Toolkit, and Axios.

## Features

✅ **Authentication**
- User Registration (Signup)
- User Login
- JWT Token-based Authentication
- Automatic Token Management
- Logout Functionality

✅ **Password Management**
- Forgot Password with email verification
- Reset Password with secure token
- Change Password for logged-in users
- Password validation and confirmation

✅ **Role-Based Access Control**
- User Role
- Admin Role
- Owner Role
- Conditional rendering based on user roles
- Protected routes

✅ **Dashboard**
- User Dashboard with personalized content
- Admin Panel with management features
- Owner Dashboard with advanced analytics and controls

✅ **Technology Stack**
- React (Frontend Framework)
- Redux Toolkit (State Management)
- Redux Thunk (Async Actions)
- Axios (HTTP Client)
- React Router DOM (Navigation)
- Vite (Build Tool)

## Project Structure

```
src/
├── components/          # Reusable components
│   └── ProtectedRoute.jsx
├── pages/              # Page components
│   ├── Home.jsx
│   ├── Login.jsx
│   ├── Signup.jsx
│   ├── Dashboard.jsx
│   ├── ForgotPassword.jsx
│   ├── ResetPassword.jsx
│   └── ChangePassword.jsx
├── redux/              # Redux store setup
│   ├── authSlice.js    # Auth reducer and thunks
│   └── store.js        # Redux store configuration
├── services/           # API services
│   └── api.js          # Axios configuration
├── styles/             # CSS files
│   ├── Auth.css
│   ├── Dashboard.css
│   └── Home.css
├── App.jsx            # Main app component
├── main.jsx           # Entry point
└── index.css          # Global styles
```

## API Configuration

**Base URL:** `https://backend-auth-c86g.onrender.com/api`

### Endpoints

- **Register:** `POST /auth/register`
- **Login:** `POST /auth/login`
- **Forgot Password:** `POST /auth/forgot-password`
- **Reset Password:** `POST /auth/reset-password`
- **Change Password:** `POST /auth/change-password` (requires token)
- **Get User Data:** `GET /user`
- **Get Admin Panel:** `GET /admin`

### Request Headers

All authenticated requests require:
```
Authorization: Bearer YOUR_TOKEN
```

## Installation

1. Clone or open the project directory
2. Install dependencies:
   ```bash
   npm install --legacy-peer-deps
   ```

## Development

Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173/`

## Build

Create a production build:
```bash
npm run build
```
/Dashboard (Protected)
- `/login` - Login page
- `/signup` - Registration page
- `/forgot-password` - Forgot password page
- `/reset-password` - Reset password with token
- `/change-password` - Change password (Protected)
- `/` - Home page (landing page)
- `/login` - Login page
- `/signup` - Registration page
- `/dashboard` - User/Admin/Owner Dashboard (Protected)

## How Authentication Works

1. **Signup/Register:**
   - User provides name, email, password, and role
   - Data is sent to the backend
   - Backend returns JWT token and user data
   - Token is stored in localStorage

2. **Login:**
   - User provides email and password
   - Backend validates credentials
   - Returns JWT token and user data
   - Token is stored in localStorage

3. **Protected Routes:**
   - All requests include token in Authorization header
   - Routes are protected with `ProtectedRoute` component
   - Unauthenticated users are redirected to login

4. **Dashboard:**
   - Shows different content based on user role
   - User: Personal dashboard with profile and orders
   - Admin: User management, order management, reports
   - Owner: Analytics, financial reports, team management

## Redux State Structure

```javascript
auth: {
  user: {
    id: string,
    name: string,
    email: string,
    role: 'user' | 'admin' | 'owner'
  },
  token: string,
  loading: boolean,
  error: string | null,
  success: boolean
}
```

## Redux Actions

### Async Thunks
- `forgotPassword(email)` - Request password reset
- `resetPassword({ token, newPassword })` - Reset password with token
- `changePassword({ oldPassword, newPassword })` - Change password for logged-in users
- `signup(userData)` - Register new user
- `login(credentials)` - Login user
- `logout()` - Logout user

### Sync Actions
- `clearError()` - Clear error message
- `clearSuccess()` - Clear success message

## Styling

The app uses a modern gradient color scheme:
- Primary: `#667eea` (Blue)
- Secondary: `#764ba2` (Purple)

All components are responsive and mobile-friendly.

## Error Handling

- API errors are caught and displayed to the user
- 401 errors automatically redirect to login
- Form validation on both client and server

## Security Features

- JWT tokens stored in localStorage
- Bearer token authentication
- Protected routes require valid token
- Automatic logout on invalid token

## Notes

- The application uses `--legacy-peer-deps` flag during installation due to ESLint peer dependency compatibility
- All API requests are intercepted to add authorization headers
- Token is automatically removed from localStorage on logout
- User data is persisted in localStorage for app persistence

## Getting Started

1. Start the development server: `npm run dev`
2. Navigate to `http://localhost:5173/`
3. Click "Sign Up" to create a new account
4. Choose your role (User, Admin, or Owner)
5. After registration, you'll be redirected to your personalized dashboard
6. The dashboard content changes based on your role

## Troubleshooting

**CORS Issues:**
- The backend must have CORS enabled for the frontend domain

**Login Fails:**
- Verify the backend URL in `src/services/api.js`
- Check that the backend is running
- Ensure credentials are correct

**Token Expired:**
- You'll be automatically redirected to login
- Clear browser cache and try again

import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
