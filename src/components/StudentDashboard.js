import React from 'react';
import PieChart from './PieChart';
// import BarChart from './BarChart';

function StudentDashboard({ student, onLogout, darkMode, toggleDarkMode, notifications }) {
  
  const downloadReport = () => {
    const reportData = `
STUDENT PERFORMANCE REPORT
==========================

Student: ${student.name}
Email: ${student.email}
Date: ${new Date().toLocaleDateString()}
Overall Average: ${getOverallAverage()}%
Grade: ${student.grade}
GPA: ${student.gpa}

SUBJECT PERFORMANCE:
${student.subjects.map(s => `
${s.name}:
  Average Score: ${calculateAverage(s.scores)}%
  Test Scores: ${s.scores.join(', ')}
  Attendance: ${s.attendance}%
  Assignments Completed: ${s.assignments}`).join('')}

STRENGTHS:
${getStrengths().length > 0 ? getStrengths().map(s => `- ${s}`).join('\n') : '- Continue working hard to develop strengths'}

AREAS FOR IMPROVEMENT:
${getAreasForImprovement().length > 0 ? getAreasForImprovement().map(item => `- ${item.subject}: ${item.average}%`).join('\n') : '- Excellent performance across all subjects'}

RECOMMENDATIONS:
${getRecommendations().map(rec => `- ${rec}`).join('\n')}

Generated on: ${new Date().toLocaleString()}
    `;
    
    const dataBlob = new Blob([reportData], {type: 'text/plain'});
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${student.name.replace(' ', '-')}-report-${new Date().toISOString().split('T')[0]}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };
  const calculateAverage = (scores) => {
    if (!scores || scores.length === 0) return 0;
    return (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(2);
  };

  const getOverallAverage = () => {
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

  const getStrengths = () => {
    return student.subjects
      .filter(s => calculateAverage(s.scores) >= 85)
      .map(s => s.name);
  };

  const getAreasForImprovement = () => {
    const areas = [];
    student.subjects.forEach(subject => {
      const avg = calculateAverage(subject.scores);
      if (avg < 75) {
        areas.push({ subject: subject.name, average: avg });
      }
    });
    return areas;
  };

  const getRecommendations = () => {
    const recommendations = [];
    student.subjects.forEach(subject => {
      const avg = calculateAverage(subject.scores);
      if (avg < 70) {
        recommendations.push(`Seek additional help in ${subject.name}`);
        recommendations.push(`Practice more ${subject.name} problems daily`);
      } else if (avg < 85) {
        recommendations.push(`Review ${subject.name} concepts regularly`);
      }
      if (subject.attendance < 90) {
        recommendations.push(`Improve attendance in ${subject.name}`);
      }
    });
    if (recommendations.length === 0) {
      recommendations.push('Excellent work! Maintain your current study habits.');
    }
    return [...new Set(recommendations)];
  };

  const overallAvg = getOverallAverage();
  const strengths = getStrengths();
  const improvements = getAreasForImprovement();

  return (
    <div>
      <nav className="navbar">
        <h1>📚 Student Dashboard</h1>
        <div className="navbar-right">
          <button className="btn btn-success" onClick={downloadReport} style={{ marginRight: '1rem', padding: '0.5rem 1rem' }}>
            📥 Download Report
          </button>
          <button 
            className="btn btn-secondary" 
            onClick={toggleDarkMode}
            style={{ marginRight: '1rem', padding: '0.5rem 1rem' }}
          >
            {darkMode ? '☀️' : '🌙'}
          </button>
          <span>Welcome, {student.name}</span>
          <button className="btn btn-secondary" onClick={onLogout}>Logout</button>
        </div>
      </nav>

      <div className="container">
        <div className="grid">
          <div className="stat-card">
            <h3>{overallAvg}%</h3>
            <p>Overall Average</p>
          </div>
          <div className="stat-card">
            <h3>{student.subjects.length}</h3>
            <p>Total Subjects</p>
          </div>
          <div className="stat-card">
            <h3>{strengths.length}</h3>
            <p>Strong Subjects</p>
          </div>
        </div>

        <div className="card">
          <PieChart 
            data={student.subjects.map(s => ({
              label: s.name,
              value: parseFloat(calculateAverage(s.scores))
            }))}
            title="Subject Performance Comparison (Pie Chart)"
          />
        </div>

        <div className="card">
          <PieChart 
            data={student.subjects.map(s => ({
              label: s.name,
              value: s.attendance
            }))}
            title="Attendance by Subject (Pie Chart)"
          />
        </div>

        <div className="card">
          <h2>Performance by Subject</h2>
          {student.subjects.map(subject => {
            const avg = calculateAverage(subject.scores);
            const percentage = (avg / 100) * 100;
            return (
              <div key={subject.name} style={{ marginBottom: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <h3 style={{ color: '#4a5568', margin: 0 }}>{subject.name}</h3>
                  <span style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#667eea' }}>{avg}%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${percentage}%` }}></div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem', fontSize: '0.9rem', color: '#718096' }}>
                  <span>Attendance: {subject.attendance}%</span>
                  <span>Assignments: {subject.assignments}</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="card">
          <h2>Score History</h2>
          <table>
            <thead>
              <tr>
                <th>Subject</th>
                <th>Test 1</th>
                <th>Test 2</th>
                <th>Test 3</th>
                <th>Test 4</th>
                <th>Test 5</th>
                <th>Average</th>
              </tr>
            </thead>
            <tbody>
              {student.subjects.map(subject => (
                <tr key={subject.name}>
                  <td style={{ fontWeight: 'bold' }}>{subject.name}</td>
                  {subject.scores.map((score, idx) => (
                    <td key={idx}>{score}</td>
                  ))}
                  <td style={{ fontWeight: 'bold', color: '#667eea' }}>{calculateAverage(subject.scores)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {strengths.length > 0 && (
          <div className="card">
            <h2>Your Strengths 💪</h2>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              {strengths.map(subject => (
                <div key={subject} className="badge badge-success" style={{ fontSize: '1rem', padding: '0.5rem 1rem' }}>
                  {subject}
                </div>
              ))}
            </div>
          </div>
        )}

        {improvements.length > 0 && (
          <div className="card">
            <h2>Areas for Improvement 📈</h2>
            {improvements.map(item => (
              <div key={item.subject} style={{ 
                background: '#fef5e7', 
                padding: '1rem', 
                borderRadius: '8px', 
                marginBottom: '1rem',
                borderLeft: '4px solid #f39c12'
              }}>
                <h3 style={{ color: '#d68910', margin: '0 0 0.5rem 0' }}>{item.subject}</h3>
                <p style={{ color: '#7d6608', margin: 0 }}>Current Average: {item.average}% - Focus on improving this subject</p>
              </div>
            ))}
          </div>
        )}

        <div className="card">
          <h2>Personalized Recommendations 🎯</h2>
          <div className="recommendations">
            <ul>
              {getRecommendations().map((rec, idx) => (
                <li key={idx}>{rec}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentDashboard;
