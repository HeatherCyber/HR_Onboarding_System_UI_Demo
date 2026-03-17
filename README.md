# HR Onboarding UI

React 18.2.0 page skeleton showing the main page structure. No business logic—placeholder UI only.

## Getting Started

```bash
nvm use 20   # Use Node 20
npm install
npm run dev
```

## Page Structure

### Shared
- `/login` - Login (Employee & HR share the same portal)
- `/register` - Registration (requires token from HR email)
- `/onboarding` - Onboarding application form

### Employee
- `/` - Home
- `/personal-info` - Personal Information
- `/visa-status` - Visa Status Management
- `/housing` - Housing

### HR
- `/hr` - HR Home (Application Tracking)
- `/hr/employees` - Employee Profiles
- `/hr/visa` - Visa Status Management
- `/hr/hiring` - Hiring Management
- `/hr/houses` - House Management

## Tech Stack

- React 18.2.0
- React Router 6
- Vite
