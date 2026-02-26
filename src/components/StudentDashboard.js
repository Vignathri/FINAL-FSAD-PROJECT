import React, { useState } from 'react';
import PieChart from './PieChart';
import './StudentDashboard.css';

function StudentDashboard({ student, onLogout, darkMode, toggleDarkMode, notifications }) {
  const [activeTab, setActiveTab] = useState('analytics');
  const [showAnalysis, setShowAnalysis] = useState(false);
  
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

  const renderDataAnalytics = () => (
    <>
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-number">{overallAvg}%</div>
          <div className="stat-label">Overall Average</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📚</div>
          <div className="stat-number">{student.subjects.length}</div>
          <div className="stat-label">Total Subjects</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">💪</div>
          <div className="stat-number">{strengths.length}</div>
          <div className="stat-label">Strong Subjects</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🎯</div>
          <div className="stat-number">{student.grade || 'A'}</div>
          <div className="stat-label">Current Grade</div>
        </div>
      </div>

      <div className="chart-grid">
        <div className="card">
          <h2>📈 Subject Performance Overview</h2>
          <PieChart 
            data={student.subjects.map(s => ({
              label: s.name,
              value: parseFloat(calculateAverage(s.scores))
            }))}
            title="Average Scores by Subject"
          />
        </div>

        <div className="card">
          <h2>📅 Attendance Trends</h2>
          <PieChart 
            data={student.subjects.map(s => ({
              label: s.name,
              value: s.attendance
            }))}
            title="Attendance by Subject"
          />
        </div>
      </div>

      <div className="card">
        <h2>📊 Performance Metrics</h2>
        {student.subjects.map(subject => {
          const avg = calculateAverage(subject.scores);
          const percentage = (avg / 100) * 100;
          return (
            <div key={subject.name} className="metric-item">
              <div className="metric-header">
                <h3>{subject.name}</h3>
                <span className="metric-value">{avg}%</span>
              </div>
              <div className="progress-bar-container">
                <div className="progress-bar-bg">
                  <div className="progress-bar-fill" style={{ width: `${percentage}%` }}>
                    <span className="progress-label">{avg}%</span>
                  </div>
                </div>
              </div>
              <div className="metric-details">
                <span>📅 Attendance: {subject.attendance}%</span>
                <span>📝 Assignments: {subject.assignments}</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="insights-grid">
        {student.subjects.map(subject => {
          const scores = subject.scores;
          const growth = scores.length > 1 ? ((scores[scores.length - 1] - scores[0]) / scores[0] * 100).toFixed(1) : 0;
          const avg = parseFloat(calculateAverage(scores));
          
          return (
            <div key={subject.name}>
              <div className="insight-card">
                <div className="insight-icon">📈</div>
                <h3>Highest Growth</h3>
                <p>{subject.name} has seen a {Math.abs(growth)}% {growth >= 0 ? 'increase' : 'decrease'} in test scores since the beginning.</p>
                <button className="insight-btn" onClick={() => setShowAnalysis(showAnalysis === subject.name ? false : subject.name)}>
                  {showAnalysis === subject.name ? 'Hide Analysis' : 'Analyze Subject'}
                </button>
              </div>
              
              {showAnalysis === subject.name && (
                <div className="analysis-panel">
                  <h4>📊 Detailed Analysis: {subject.name}</h4>
                  <div className="analysis-stats">
                    <div className="analysis-stat">
                      <span className="stat-label">Current Average</span>
                      <span className="stat-value">{avg}%</span>
                    </div>
                    <div className="analysis-stat">
                      <span className="stat-label">Growth Rate</span>
                      <span className="stat-value">{Math.abs(growth)}%</span>
                    </div>
                    <div className="analysis-stat">
                      <span className="stat-label">Attendance</span>
                      <span className="stat-value">{subject.attendance}%</span>
                    </div>
                    <div className="analysis-stat">
                      <span className="stat-label">Assignments</span>
                      <span className="stat-value">{subject.assignments}</span>
                    </div>
                  </div>
                  <div className="score-progression">
                    <h5>Score Progression</h5>
                    <div className="progression-bars">
                      {scores.map((score, idx) => (
                        <div key={idx} className="progression-item">
                          <div className="progression-label">Test {idx + 1}</div>
                          <div className="progression-bar-bg">
                            <div className="progression-bar-fill" style={{ width: `${score}%` }}>
                              <span>{score}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="analysis-insights">
                    <h5>💡 Key Insights</h5>
                    <ul>
                      <li>{growth >= 0 ? '✅ Positive trend - Keep up the good work!' : '⚠️ Declining trend - Consider extra study time'}</li>
                      <li>{subject.attendance >= 95 ? '✅ Excellent attendance record' : '📅 Attendance could be improved'}</li>
                      <li>{avg >= 85 ? '🌟 Strong performance in this subject' : '📚 Room for improvement - seek help if needed'}</li>
                    </ul>
                  </div>
                </div>
              )}
            </div>
          );
        }).slice(0, 1)}
        
        {student.subjects.filter(s => s.attendance < 90).map(subject => (
          <div key={subject.name} className="insight-card alert">
            <div className="insight-icon">⚠️</div>
            <h3>Performance Alert</h3>
            <p>{subject.name} attendance is at {subject.attendance}%. This may impact your final grades by up to 5%.</p>
            <button className="insight-btn">View Alert Details</button>
          </div>
        )).slice(0, 1)}
        
        {student.subjects.filter(s => parseFloat(calculateAverage(s.scores)) < 80).map(subject => (
          <div key={subject.name} className="insight-card info">
            <div className="insight-icon">💡</div>
            <h3>Resource Allocation</h3>
            <p>Extra tutoring in {subject.name} would help maintain a 3.5+ GPA. Consider scheduling study sessions.</p>
            <button className="insight-btn">Review Suggestions</button>
          </div>
        )).slice(0, 1)}
      </div>
    </>
  );

  const renderPerformanceScores = () => (
    <>
      <div className="card">
        <h2>📋 Detailed Score History</h2>
        <div className="table-responsive">
          <table className="performance-table">
            <thead>
              <tr>
                <th>Subject</th>
                <th>Test 1</th>
                <th>Test 2</th>
                <th>Test 3</th>
                <th>Test 4</th>
                <th>Test 5</th>
                <th>Average</th>
                <th>Grade</th>
              </tr>
            </thead>
            <tbody>
              {student.subjects.map(subject => {
                const avg = parseFloat(calculateAverage(subject.scores));
                const grade = avg >= 90 ? 'A+' : avg >= 80 ? 'A' : avg >= 70 ? 'B' : avg >= 60 ? 'C' : 'D';
                return (
                  <tr key={subject.name}>
                    <td className="subject-name">{subject.name}</td>
                    {subject.scores.map((score, idx) => (
                      <td key={idx} className={score >= 85 ? 'high-score' : score < 70 ? 'low-score' : ''}>
                        {score}
                      </td>
                    ))}
                    <td className="average-score">{avg}%</td>
                    <td className="grade-badge">{grade}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card">
        <h2>📈 Progress Tracking</h2>
        {student.subjects.map(subject => {
          const scores = subject.scores;
          const trend = scores[scores.length - 1] > scores[0] ? 'up' : 'down';
          return (
            <div key={subject.name} className="progress-card">
              <div className="progress-header">
                <h3>{subject.name}</h3>
                <span className={`trend ${trend}`}>
                  {trend === 'up' ? '📈 Improving' : '📉 Needs Attention'}
                </span>
              </div>
              <div className="score-timeline">
                {scores.map((score, idx) => (
                  <div key={idx} className="timeline-item">
                    <div className="timeline-label">Test {idx + 1}</div>
                    <div className="timeline-score">{score}</div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );

  const renderStrengthsRecommendations = () => (
    <>
      {strengths.length > 0 && (
        <div className="card success-card">
          <h2>💪 Your Strengths</h2>
          <p className="section-description">Subjects where you excel (85% or above)</p>
          <div className="strengths-grid">
            {strengths.map(subject => (
              <div key={subject} className="strength-item">
                <span className="strength-icon">🌟</span>
                <span className="strength-name">{subject}</span>
                <span className="strength-score">{calculateAverage(student.subjects.find(s => s.name === subject).scores)}%</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {improvements.length > 0 && (
        <div className="card warning-card">
          <h2>📈 Areas for Improvement</h2>
          <p className="section-description">Subjects that need more attention (below 75%)</p>
          {improvements.map(item => (
            <div key={item.subject} className="improvement-item">
              <div className="improvement-header">
                <h3>{item.subject}</h3>
                <span className="improvement-score">{item.average}%</span>
              </div>
              <p className="improvement-message">Focus on improving this subject to reach your full potential</p>
              <div className="improvement-actions">
                <span>🎯 Target: 75%+</span>
                <span>📚 Study more regularly</span>
                <span>👨‍🏫 Seek teacher help</span>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="card info-card">
        <h2>🎯 Personalized Recommendations</h2>
        <p className="section-description">Actionable steps to improve your academic performance</p>
        <div className="recommendations-list">
          {getRecommendations().map((rec, idx) => (
            <div key={idx} className="recommendation-item">
              <span className="rec-number">{idx + 1}</span>
              <span className="rec-text">{rec}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <h2>💬 Teacher Feedback</h2>
        <div className="feedback-section">
          {student.subjects.map(subject => {
            const avg = parseFloat(calculateAverage(subject.scores));
            let feedback = '';
            if (avg >= 90) feedback = 'Excellent work! Keep up the outstanding performance.';
            else if (avg >= 80) feedback = 'Great job! Continue your consistent efforts.';
            else if (avg >= 70) feedback = 'Good progress. Focus on strengthening weak areas.';
            else feedback = 'Needs improvement. Please schedule extra help sessions.';
            
            return (
              <div key={subject.name} className="feedback-item">
                <div className="feedback-subject">{subject.name}</div>
                <div className="feedback-text">💬 {feedback}</div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );

  const renderProfile = () => (
    <>
      <div className="card profile-card">
        <div className="profile-header">
          <div className="profile-avatar-large">{student.avatar || '👤'}</div>
          <h2>{student.name}</h2>
          <p className="profile-role">Student</p>
        </div>
        
        <div className="profile-section">
          <h3>📝 Personal Information</h3>
          <div className="profile-info-grid">
            <div className="info-item">
              <span className="info-label">Full Name</span>
              <span className="info-value">{student.name}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Student ID</span>
              <span className="info-value">STU{String(student.id).padStart(5, '0')}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Grade</span>
              <span className="info-value">{student.grade || 'N/A'}</span>
            </div>
            <div className="info-item">
              <span className="info-label">GPA</span>
              <span className="info-value">{student.gpa || '0.0'}</span>
            </div>
          </div>
        </div>

        <div className="profile-section">
          <h3>📧 Contact Information</h3>
          <div className="profile-info-grid">
            <div className="info-item">
              <span className="info-label">Email</span>
              <span className="info-value">{student.email}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Phone</span>
              <span className="info-value">+1 (555) 123-4567</span>
            </div>
            <div className="info-item">
              <span className="info-label">Address</span>
              <span className="info-value">123 Education St, Learning City</span>
            </div>
            <div className="info-item">
              <span className="info-label">Emergency Contact</span>
              <span className="info-value">+1 (555) 987-6543</span>
            </div>
          </div>
        </div>

        <div className="profile-section">
          <h3>🏫 Academic Information</h3>
          <div className="profile-info-grid">
            <div className="info-item">
              <span className="info-label">Enrollment Date</span>
              <span className="info-value">September 2023</span>
            </div>
            <div className="info-item">
              <span className="info-label">Expected Graduation</span>
              <span className="info-value">June 2027</span>
            </div>
            <div className="info-item">
              <span className="info-label">Total Subjects</span>
              <span className="info-value">{student.subjects?.length || 0}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Overall Average</span>
              <span className="info-value">{getOverallAverage()}%</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );

  return (
    <div className="dashboard-wrapper">
      <nav className="top-navbar">
        <div className="navbar-brand">
          <span className="brand-icon">📚</span>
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
            className={`nav-tab ${activeTab === 'performance' ? 'active' : ''}`}
            onClick={() => setActiveTab('performance')}
          >
            <span className="tab-icon">📈</span>
            Performance & Scores
          </button>
          <button 
            className={`nav-tab ${activeTab === 'recommendations' ? 'active' : ''}`}
            onClick={() => setActiveTab('recommendations')}
          >
            <span className="tab-icon">🎯</span>
            Strengths, Recommendations & Feedback
          </button>
          <button 
            className={`nav-tab ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveTab('profile')}
          >
            <span className="tab-icon">👤</span>
            Profile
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
            <span className="user-avatar">{student.avatar || '👤'}</span>
            <span className="user-name">{student.name}</span>
          </div>
          <button className="btn-logout" onClick={onLogout}>Logout</button>
        </div>
      </nav>

      <div className="dashboard-content">
        <div className="content-header">
          <h1>
            {activeTab === 'analytics' && '📊 Data Analytics'}
            {activeTab === 'performance' && '📈 Performance & Scores'}
            {activeTab === 'recommendations' && '🎯 Strengths, Recommendations & Feedback'}
            {activeTab === 'profile' && '👤 My Profile'}
          </h1>
          <p className="content-subtitle">
            {activeTab === 'analytics' && 'Comprehensive overview of your academic performance'}
            {activeTab === 'performance' && 'Detailed breakdown of your test scores and progress'}
            {activeTab === 'recommendations' && 'Personalized insights to help you succeed'}
            {activeTab === 'profile' && 'View and manage your personal information'}
          </p>
        </div>

        <div className="tab-content">
          {activeTab === 'analytics' && renderDataAnalytics()}
          {activeTab === 'performance' && renderPerformanceScores()}
          {activeTab === 'recommendations' && renderStrengthsRecommendations()}
          {activeTab === 'profile' && renderProfile()}
        </div>
      </div>
    </div>
  );
}

export default StudentDashboard;
