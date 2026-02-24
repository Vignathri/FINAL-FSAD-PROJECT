import React from 'react';
import './BarChart.css';

function BarChart({ data, title, color = '#667eea' }) {
  const maxValue = Math.max(...data.map(d => d.value));

  return (
    <div className="bar-chart">
      <h3 className="chart-title">{title}</h3>
      <div className="chart-container">
        {data.map((item, index) => (
          <div key={index} className="bar-wrapper">
            <div className="bar-label">{item.label}</div>
            <div className="bar-track">
              <div 
                className="bar-fill" 
                style={{ 
                  height: `${(item.value / maxValue) * 100}%`,
                  background: color
                }}
              >
                <span className="bar-value">{item.value}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BarChart;
