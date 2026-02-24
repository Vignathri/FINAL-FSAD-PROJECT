# Student Performance Analytics System

A comprehensive web application for tracking and analyzing student academic performance with role-based dashboards for teachers and students.

## Features

### Teacher Dashboard
- View all student performance data
- Add new test scores
- Generate detailed reports
- Track class averages
- Identify high performers
- Get actionable recommendations

### Student Dashboard
- View personal performance metrics
- Track progress by subject
- See score history
- Identify strengths and weaknesses
- Receive personalized recommendations

## Demo Credentials

**Teacher:**
- Email: teacher@school.com
- Password: teacher123

**Students:**
- Email: john@student.com / Password: student123
- Email: jane@student.com / Password: student123
- Email: mike@student.com / Password: student123

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Build for Production

```bash
npm run build
```

## Deployment

### Deploy to Vercel

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

### Deploy to Netlify

1. Build the project:
```bash
npm run build
```

2. Drag and drop the `build` folder to [Netlify Drop](https://app.netlify.com/drop)

Or use Netlify CLI:
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=build
```

## Technology Stack

- React 18
- CSS3
- LocalStorage for data persistence

## Project Structure

```
src/
├── components/
│   ├── Login.js
│   ├── Login.css
│   ├── TeacherDashboard.js
│   └── StudentDashboard.js
├── App.js
├── App.css
├── index.js
└── index.css
```
