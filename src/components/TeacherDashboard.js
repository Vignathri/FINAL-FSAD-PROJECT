import React, { useState } from 'react';
import PieChart from './PieChart';

function TeacherDashboard({ teacher, students, onLogout, onUpdateStudents, darkMode, toggleDarkMode, addNotification }) {
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newScore, setNewScore] = useState({ studentId: '', subject: '', score: '' });
  const [activeTab, setActiveTab] = useState('analytics');

  const downloadReport = () => {
    const reportData = `
CLASS PERFORMANCE REPORT
========================

Teacher: ${teacher.name}
Date: ${new Date().toLocaleDateString()}
Class Average: ${classAverage}%
Total Students: ${students.length}
High Performers: ${students.filter(s => getOverallAverage(s) >= 75).length}

STUDENT PERFORMANCE DETAILS:
${students.map(s => `
${s.name}:
  Overall Average: ${getOverallAverage(s)}%
  Mathematics: ${calculateAverage(s.subjects.find(sub => sub.name === 'Mathematics')?.scores || [])}% (Attendance: ${s.subjects.find(sub => sub.name === 'Mathematics')?.attendance || 0}%)
  Science: ${calculateAverage(s.subjects.find(sub => sub.name === 'Science')?.scores || [])}% (Attendance: ${s.subjects.find(sub => sub.name === 'Science')?.attendance || 0}%)
  English: ${calculateAverage(s.subjects.find(sub => sub.name === 'English')?.scores || [])}% (Attendance: ${s.subjects.find(sub => sub.name === 'English')?.attendance || 0}%)`).join('')}

Generated on: ${new Date().toLocaleString()}
    `;
    
    const dataBlob = new Blob([reportData], {type: 'text/plain'});
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `class-report-${new Date().toISOString().split('T')[0]}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const calculateAverage = (scores) => {
    if (!scores || scores.length === 0) return 0;
    return (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(2);
  };

  const getOverallAverage = (student) => {
    let total = 0;
    let count = 0;
    student.subjects.forEach(subject => {
      subject.scores.forEach(score => {
        total += score;
        count++;
      });
    });
    return count > 0 ? (total / count).toFixed(2) : 0;
  };

  const getPerformanceLevel = (avg) => {
    if (avg >= 90) return { level: 'Excellent', class: 'badge-success' };
    if (avg >= 75) return { level: 'Good', class: 'badge-success' };
    if (avg >= 60) return { level: 'Average', class: 'badge-warning' };
    return { level: 'Needs Improvement', class: 'badge-danger' };
  };

  const getRecommendations = (student) => {
    const recommendations = [];
    student.subjects.forEach(subject => {
      const avg = calculateAverage(subject.scores);
      if (avg < 70) {
        recommendations.push(`Focus on ${subject.name} - current average: ${avg}%`);
      }
      if (subject.attendance < 90) {
        recommendations.push(`Improve attendance in ${subject.name} - current: ${subject.attendance}%`);
      }
    });
    if (recommendations.length === 0) {
      recommendations.push('Excellent performance! Keep up the good work.');
    }
    return recommendations;
  };

  const handleAddScore = () => {
    if (!newScore.studentId || !newScore.subject || !newScore.score) return;
    
    const updatedStudents = students.map(student => {
      if (student.id === parseInt(newScore.studentId)) {
        return {
          ...student,
          subjects: student.subjects.map(subject => {
            if (subject.name === newScore.subject) {
              return {
                ...subject,
                scores: [...subject.scores, parseInt(newScore.score)]
              };
            }
            return subject;
          })
        };
      }
      return student;
    });
    
    onUpdateStudents(updatedStudents);
    addNotification('success', `Score added for ${students.find(s => s.id === parseInt(newScore.studentId))?.name}`);
    setNewScore({ studentId: '', subject: '', score: '' });
    setShowAddForm(false);
  };

  const classAverage = students.length > 0 
    ? (students.reduce((sum, s) => sum + parseFloat(getOverallAverage(s)), 0) / students.length).toFixed(2)
    : 0;

  const renderDataAnalytics = () => (
    <>
      <div className="grid">
        <div className="stat-card">
          <h3>{students.length}</h3>
          <p>Total Students</p>
        </div>
        <div className="stat-card">
          <h3>{classAverage}%</h3>
          <p>Class Average</p>
        </div>
        <div className="stat-card">
          <h3>{students.filter(s => getOverallAverage(s) >= 75).length}</h3>
          <p>High Performers</p>
        </div>
      </div>

      <div className="card">
        <PieChart 
          data={students.map(s => ({
            label: s.name.split(' ')[0],
            value: parseFloat(getOverallAverage(s))
          }))}
          title="Class Performance Overview"
        />
      </div>

      <div className="card">
        <PieChart 
          data={[
            { label: 'Math', value: parseFloat((students.reduce((sum, s) => sum + parseFloat(calculateAverage(s.subjects.find(sub => sub.name === 'Mathematics')?.scores || [0])), 0) / students.length).toFixed(2)) },
            { label: 'Science', value: parseFloat((students.reduce((sum, s) => sum + parseFloat(calculateAverage(s.subjects.find(sub => sub.name === 'Science')?.scores || [0])), 0) / students.length).toFixed(2)) },
            { label: 'English', value: parseFloat((students.reduce((sum, s) => sum + parseFloat(calculateAverage(s.subjects.find(sub => sub.name === 'English')?.scores || [0])), 0) / students.length).toFixed(2)) }
          ]}
          title="Subject-wise Class Average"
        />
      </div>
    </>
  );

  const renderStudentManagement = () => (
    <>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2>Student Performance Overview</h2>
          <button className="btn btn-success" onClick={() => setShowAddForm(!showAddForm)}>
            {showAddForm ? 'Cancel' : 'Add Score'}
          </button>
        </div>

        {showAddForm && (
          <div style={{ background: '#f7fafc', padding: '1.5rem', borderRadius: '8px', marginBottom: '1.5rem' }}>
            <h3 style={{ marginBottom: '1rem' }}>Add New Score</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr auto', gap: '1rem' }}>
              <select value={newScore.studentId} onChange={(e) => setNewScore({...newScore, studentId: e.target.value})}>
                <option value="">Select Student</option>
                {students.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
              <select value={newScore.subject} onChange={(e) => setNewScore({...newScore, subject: e.target.value})}>
                <option value="">Select Subject</option>
                <option value="Mathematics">Mathematics</option>
                <option value="Science">Science</option>
                <option value="English">English</option>
              </select>
              <input 
                type="number" 
                placeholder="Score (0-100)" 
                min="0" 
                max="100"
                value={newScore.score}
                onChange={(e) => setNewScore({...newScore, score: e.target.value})}
              />
              <button className="btn btn-primary" onClick={handleAddScore}>Add</button>
            </div>
          </div>
        )}

        <table>
          <thead>
            <tr>
              <th>Student Name</th>
              <th>Overall Average</th>
              <th>Performance</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {students.map(student => {
              const avg = getOverallAverage(student);
              const performance = getPerformanceLevel(avg);
              return (
                <tr key={student.id}>
                  <td>{student.name}</td>
                  <td>{avg}%</td>
                  <td><span className={`badge ${performance.class}`}>{performance.level}</span></td>
                  <td>
                    <button 
                      className="btn btn-primary" 
                      style={{ padding: '0.4rem 1rem', fontSize: '0.9rem' }}
                      onClick={() => setSelectedStudent(selectedStudent?.id === student.id ? null : student)}
                    >
                      {selectedStudent?.id === student.id ? 'Hide' : 'View Details'}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {selectedStudent && (
        <div className="card">
          <h2>Detailed Report: {selectedStudent.name}</h2>
          
          {selectedStudent.subjects.map(subject => {
            const avg = calculateAverage(subject.scores);
            return (
              <div key={subject.name} style={{ marginBottom: '2rem' }}>
                <h3 style={{ color: '#4a5568', marginBottom: '1rem' }}>{subject.name}</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                  <div>
                    <p style={{ color: '#718096', fontSize: '0.9rem' }}>Average Score</p>
                    <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#667eea' }}>{avg}%</p>
                  </div>
                  <div>
                    <p style={{ color: '#718096', fontSize: '0.9rem' }}>Assignments</p>
                    <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#667eea' }}>{subject.assignments}</p>
                  </div>
                  <div>
                    <p style={{ color: '#718096', fontSize: '0.9rem' }}>Attendance</p>
                    <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#667eea' }}>{subject.attendance}%</p>
                  </div>
                </div>
                <div>
                  <p style={{ color: '#718096', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Score History</p>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {subject.scores.map((score, idx) => (
                      <div key={idx} style={{ 
                        background: '#667eea', 
                        color: 'white', 
                        padding: '0.5rem 1rem', 
                        borderRadius: '8px',
                        fontWeight: 'bold'
                      }}>
                        {score}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}

          <div className="recommendations">
            <h4>Recommendations</h4>
            <ul>
              {getRecommendations(selectedStudent).map((rec, idx) => (
                <li key={idx}>{rec}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );

  return (
    <div className="dashboard-wrapper">
      <nav className="top-navbar">
        <div className="navbar-brand">
          <span className="brand-icon">📊</span>
          <span className="brand-text">EduTrack Pro</span>
        </div>
        
        <div className="nav-tabs">
          <button 
            className={`nav-tab ${activeTab === 'analytics' ? 'active' : ''}`}
            onClick={() => setActiveTab('analytics')}
          >
            <span className="tab-icon">📊</span>
            Data Analytics
          </button>
          <button 
            className={`nav-tab ${activeTab === 'management' ? 'active' : ''}`}
            onClick={() => setActiveTab('management')}
          >
            <span className="tab-icon">👥</span>
            Student Management
          </button>
        </div>

        <div className="navbar-actions">
          <button className="action-btn" onClick={downloadReport} title="Download Report">
            📥
          </button>
          <button className="action-btn" onClick={toggleDarkMode} title="Toggle Theme">
            {darkMode ? '☀️' : '🌙'}
          </button>
          <div className="user-info">
            <span className="user-avatar">{teacher.avatar || '👨🏫'}</span>
            <span className="user-name">{teacher.name}</span>
          </div>
          <button className="btn-logout" onClick={onLogout}>Logout</button>
        </div>
      </nav>

      <div className="dashboard-content">
        <div className="content-header">
          <h1>
            {activeTab === 'analytics' && '📊 Data Analytics'}
            {activeTab === 'management' && '👥 Student Management'}
          </h1>
          <p className="content-subtitle">
            {activeTab === 'analytics' && 'Comprehensive overview of class performance'}
            {activeTab === 'management' && 'Manage student scores and view detailed reports'}
          </p>
        </div>

        <div className="tab-content">
          {activeTab === 'analytics' && renderDataAnalytics()}
          {activeTab === 'management' && renderStudentManagement()}
        </div>
      </div>
    </div>
  );
}

export default TeacherDashboard;