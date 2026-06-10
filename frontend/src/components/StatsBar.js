import React from 'react';

export default function StatsBar({ stats }) {
  const cards = [
    { label: 'Total Tasks', value: stats.total, icon: '📊', color: '#6366f1' },
    { label: 'To Do', value: stats.todo, icon: '📋', color: '#8b5cf6' },
    { label: 'In Progress', value: stats.inProgress, icon: '⚡', color: '#f59e0b' },
    { label: 'Completed', value: stats.completed, icon: '✅', color: '#10b981' }
  ];

  const completionPct = stats.total > 0
    ? Math.round((stats.completed / stats.total) * 100)
    : 0;

  return (
    <div className="stats-section">
      <div className="stats-cards">
        {cards.map(card => (
          <div key={card.label} className="stat-card">
            <div className="stat-icon" style={{ color: card.color }}>{card.icon}</div>
            <div className="stat-value" style={{ color: card.color }}>{card.value}</div>
            <div className="stat-label">{card.label}</div>
          </div>
        ))}
      </div>
      {stats.total > 0 && (
        <div className="progress-bar-wrapper">
          <div className="progress-bar-label">
            <span>Overall Progress</span>
            <span>{completionPct}%</span>
          </div>
          <div className="progress-bar-track">
            <div
              className="progress-bar-fill"
              style={{ width: `${completionPct}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
