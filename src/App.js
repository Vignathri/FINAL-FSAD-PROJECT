import React, { useState, useEffect, useMemo, useCallback, lazy, Suspense } from 'react';
import './App.css';

const Login = lazy(() => import('./components/Login'));
const TeacherDashboard = lazy(() => import('./components/TeacherDashboard'));
const StudentDashboard = lazy(() => import('./components/StudentDashboard'));

function App() {
  const [user, setUser] = useState(null);
  const [students, setStudents] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

  const initialData = useMemo(() => ({
    teachers: [
      { id: 1, name: 'Dr. Sarah Williams', email: 'teacher@school.com', password: 'teacher123', department: 'Mathematics', avatar: '👩🏫' },
      { id: 2, name: 'Prof. Robert Chen', email: 'robert@teacher.com', password: 'teacher123', department: 'Science', avatar: '👨🔬' },
      { id: 3, name: 'Ms. Emily Davis', email: 'emily@teacher.com', password: 'teacher123', department: 'English', avatar: '👩💼' },
      { id: 4, name: 'Dinesh Dhanasiri', email: 'Dhanasiridiensh@gmail.com', password: 'Dinesh@1234', department: 'Computer Science', avatar: '👨🏫' }
    ],
    students: [
      { id: 1, name: 'John Doe', email: 'john@student.com', password: 'student123', teacherId: 1, avatar: '👨🎓', grade: 'A', gpa: 3.8, subjects: [
        { name: 'Mathematics', scores: [85, 90, 78, 92, 88], assignments: 5, attendance: 95, lastUpdated: new Date().toISOString() },
        { name: 'Science', scores: [75, 80, 85, 78, 82], assignments: 5, attendance: 90, lastUpdated: new Date().toISOString() },
        { name: 'English', scores: [88, 92, 85, 90, 87], assignments: 5, attendance: 98, lastUpdated: new Date().toISOString() }
      ]},
      { id: 2, name: 'Jane Smith', email: 'jane@student.com', password: 'student123', teacherId: 1, avatar: '👩🎓', grade: 'A+', gpa: 3.9, subjects: [
        { name: 'Mathematics', scores: [92, 95, 88, 90, 93], assignments: 5, attendance: 98, lastUpdated: new Date().toISOString() },
        { name: 'Science', scores: [85, 88, 90, 87, 89], assignments: 5, attendance: 95, lastUpdated: new Date().toISOString() },
        { name: 'English', scores: [78, 82, 80, 85, 83], assignments: 5, attendance: 92, lastUpdated: new Date().toISOString() }
      ]},
      { id: 3, name: 'Mike Johnson', email: 'mike@student.com', password: 'student123', teacherId: 1, avatar: '👨💻', grade: 'B', gpa: 3.2, subjects: [
        { name: 'Mathematics', scores: [70, 75, 72, 78, 76], assignments: 5, attendance: 85, lastUpdated: new Date().toISOString() },
        { name: 'Science', scores: [68, 72, 75, 70, 73], assignments: 5, attendance: 88, lastUpdated: new Date().toISOString() },
        { name: 'English', scores: [82, 85, 80, 88, 84], assignments: 5, attendance: 90, lastUpdated: new Date().toISOString() }
      ]},
      { id: 4, name: 'Vignathri Kannikanti', email: 'kannikantivignathri@gmail.com', password: 'Vijju@1234', teacherId: 1, avatar: '👩🎓', grade: 'A', gpa: 3.7, subjects: [
        { name: 'Mathematics', scores: [88, 92, 85, 90, 87], assignments: 5, attendance: 96, lastUpdated: new Date().toISOString() },
        { name: 'Science', scores: [84, 89, 91, 86, 88], assignments: 5, attendance: 94, lastUpdated: new Date().toISOString() },
        { name: 'English', scores: [90, 93, 87, 91, 89], assignments: 5, attendance: 98, lastUpdated: new Date().toISOString() }
      ]},
      { id: 5, name: 'Rishitha Athota', email: 'Athotarishitha@gmail.com', password: 'Rishi@1234', teacherId: 1, avatar: '👩🎓', grade: 'A+', gpa: 3.9, subjects: [
        { name: 'Mathematics', scores: [95, 93, 97, 94, 96], assignments: 5, attendance: 99, lastUpdated: new Date().toISOString() },
        { name: 'Science', scores: [92, 94, 90, 95, 93], assignments: 5, attendance: 97, lastUpdated: new Date().toISOString() },
        { name: 'English', scores: [89, 91, 93, 90, 92], assignments: 5, attendance: 98, lastUpdated: new Date().toISOString() }
      ]},
      { id: 6, name: 'Lahari Abburi', email: 'Abburilahari@gmail.com', password: 'Lahari@1234', teacherId: 1, avatar: '👩🎓', grade: 'A', gpa: 3.8, subjects: [
        { name: 'Mathematics', scores: [86, 90, 88, 92, 89], assignments: 5, attendance: 95, lastUpdated: new Date().toISOString() },
        { name: 'Science', scores: [87, 85, 91, 88, 90], assignments: 5, attendance: 93, lastUpdated: new Date().toISOString() },
        { name: 'English', scores: [92, 89, 91, 87, 90], assignments: 5, attendance: 96, lastUpdated: new Date().toISOString() }
      ]},
      { id: 7, name: 'Poojitha Avirneni', email: 'Avirnenipoojitha@gmail.com', password: 'Pooji@1234', teacherId: 1, avatar: '👩🎓', grade: 'A', gpa: 3.7, subjects: [
        { name: 'Mathematics', scores: [85, 88, 86, 90, 87], assignments: 5, attendance: 94, lastUpdated: new Date().toISOString() },
        { name: 'Science', scores: [89, 87, 90, 85, 88], assignments: 5, attendance: 92, lastUpdated: new Date().toISOString() },
        { name: 'English', scores: [88, 91, 86, 89, 87], assignments: 5, attendance: 95, lastUpdated: new Date().toISOString() }
      ]},
      { id: 8, name: 'Sai Krishna Sri Parvathaneni', email: 'Parvathanenisaikrishnasri@gmail.com', password: 'Sai@1234', teacherId: 1, avatar: '👩🎓', grade: 'A+', gpa: 3.9, subjects: [
        { name: 'Mathematics', scores: [94, 96, 93, 95, 97], assignments: 5, attendance: 98, lastUpdated: new Date().toISOString() },
        { name: 'Science', scores: [91, 93, 95, 92, 94], assignments: 5, attendance: 97, lastUpdated: new Date().toISOString() },
        { name: 'English', scores: [90, 92, 89, 93, 91], assignments: 5, attendance: 96, lastUpdated: new Date().toISOString() }
      ]},
      { id: 9, name: 'Nanditha Avirneni', email: 'Avirneninanditha@gmail.com', password: 'Nandu@1234', teacherId: 1, avatar: '👩🎓', grade: 'A', gpa: 3.8, subjects: [
        { name: 'Mathematics', scores: [87, 89, 91, 88, 90], assignments: 5, attendance: 96, lastUpdated: new Date().toISOString() },
        { name: 'Science', scores: [90, 88, 92, 89, 91], assignments: 5, attendance: 94, lastUpdated: new Date().toISOString() },
        { name: 'English', scores: [86, 90, 88, 91, 89], assignments: 5, attendance: 97, lastUpdated: new Date().toISOString() }
      ]}
    ],
    notifications: [
      { id: 1, type: 'assignment', message: 'New Math assignment due tomorrow', timestamp: new Date().toISOString(), read: false },
      { id: 2, type: 'grade', message: 'Science test results available', timestamp: new Date().toISOString(), read: false }
    ]
  }), []);

  useEffect(() => {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('teachers');
    localStorage.removeItem('students');
    localStorage.removeItem('notifications');
    
    const savedDarkMode = localStorage.getItem('darkMode');
    
    if (savedDarkMode) setDarkMode(JSON.parse(savedDarkMode));
    
    setTeachers(initialData.teachers);
    setStudents(initialData.students);
    setNotifications(initialData.notifications);
    
    localStorage.setItem('teachers', JSON.stringify(initialData.teachers));
    localStorage.setItem('students', JSON.stringify(initialData.students));
    localStorage.setItem('notifications', JSON.stringify(initialData.notifications));
  }, [initialData]);

  const handleSignup = useCallback((name, email, password, role) => {
    if (role === 'student') {
      const newStudent = {
        id: students.length + 1,
        name,
        email,
        password,
        avatar: '👨🎓',
        grade: 'N/A',
        gpa: 0,
        subjects: [
          { name: 'Mathematics', scores: [], assignments: 0, attendance: 0 },
          { name: 'Science', scores: [], assignments: 0, attendance: 0 },
          { name: 'English', scores: [], assignments: 0, attendance: 0 }
        ]
      };
      const updatedStudents = [...students, newStudent];
      setStudents(updatedStudents);
      localStorage.setItem('students', JSON.stringify(updatedStudents));
      return true;
    } else if (role === 'teacher') {
      const newTeacher = {
        id: teachers.length + 1,
        name,
        email,
        password,
        department: 'General',
        avatar: '👨🏫'
      };
      const updatedTeachers = [...teachers, newTeacher];
      setTeachers(updatedTeachers);
      localStorage.setItem('teachers', JSON.stringify(updatedTeachers));
      return true;
    }
    return false;
  }, [students, teachers]);

  const handleForgotPassword = useCallback((email, role) => {
    const users = role === 'teacher' ? teachers : students;
    const user = users.find(u => u.email === email);
    return user ? { success: true, password: user.password } : { success: false };
  }, [teachers, students]);

  const handleLogin = useCallback((email, password, role) => {
    const users = role === 'teacher' ? teachers : students;
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      const userWithRole = { ...user, role, lastLogin: new Date().toISOString() };
      setUser(userWithRole);
      localStorage.setItem('currentUser', JSON.stringify(userWithRole));
      return true;
    }
    return false;
  }, [teachers, students]);

  const handleLogout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('currentUser');
  }, []);

  const toggleDarkMode = useCallback(() => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    localStorage.setItem('darkMode', JSON.stringify(newMode));
  }, [darkMode]);

  const addNotification = useCallback((type, message) => {
    const newNotification = {
      id: Date.now(),
      type,
      message,
      timestamp: new Date().toISOString(),
      read: false
    };
    const updated = [newNotification, ...notifications];
    setNotifications(updated);
    localStorage.setItem('notifications', JSON.stringify(updated));
  }, [notifications]);

  const updateStudents = useCallback((updatedStudents) => {
    setStudents(updatedStudents);
    localStorage.setItem('students', JSON.stringify(updatedStudents));
  }, []);

  return (
    <div className={`App ${darkMode ? 'dark-mode' : ''}`}>
      <Suspense fallback={<div className="loading">🚀 Loading...</div>}>
        {!user ? (
          <Login 
            onLogin={handleLogin}
            onSignup={handleSignup}
            onForgotPassword={handleForgotPassword}
            darkMode={darkMode}
            toggleDarkMode={toggleDarkMode}
          />
        ) : user.role === 'teacher' ? (
          <TeacherDashboard 
            teacher={user}
            students={students}
            notifications={notifications}
            onLogout={handleLogout}
            onUpdateStudents={updateStudents}
            darkMode={darkMode}
            toggleDarkMode={toggleDarkMode}
            addNotification={addNotification}
          />
        ) : (
          <StudentDashboard 
            student={user}
            notifications={notifications.filter(n => n.studentId === user.id || !n.studentId)}
            onLogout={handleLogout}
            darkMode={darkMode}
            toggleDarkMode={toggleDarkMode}
          />
        )}
      </Suspense>
    </div>
  );
}

export default React.memo(App);
