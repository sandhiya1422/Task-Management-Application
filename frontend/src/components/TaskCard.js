import React from 'react';
import { format, isPast, isToday } from 'date-fns';

const PRIORITY_CONFIG = {
  high: { label: 'High', color: '#ef4444', bg: '#fef2f2' },
  medium: { label: 'Medium', color: '#f59e0b', bg: '#fffbeb' },
  low: { label: 'Low', color: '#10b981', bg: '#f0fdf4' }
};

const STATUS_CONFIG = {
  'todo': { label: 'To Do', color: '#6366f1' },
  'in-progress': { label: 'In Progress', color: '#f59e0b' },
  'completed': { label: 'Done', color: '#10b981' }
};

export default function TaskCard({ task, onEdit, onDelete, onStatusToggle, compact }) {
  const priority = PRIORITY_CONFIG[task.priority];
  const status = STATUS_CONFIG[task.status];

  const isOverdue = task.dueDate && isPast(new Date(task.dueDate)) && task.status !== 'completed';
  const isDueToday = task.dueDate && isToday(new Date(task.dueDate));

  const handleDelete = (e) => {
    e.stopPropagation();
    if (window.confirm('Delete this task?')) onDelete(task._id);
  };

  return (
    <div className={`task-card ${task.status === 'completed' ? 'completed' : ''} ${compact ? 'compact' : ''}`}>
      <div className="task-card-top">
        <button
          className={`status-checkbox ${task.status}`}
          onClick={() => onStatusToggle(task)}
          title="Cycle status"
        >
          {task.status === 'completed' ? '✓' : task.status === 'in-progress' ? '◑' : '○'}
        </button>

        <div className="task-card-body" onClick={() => onEdit(task)}>
          <h3 className="task-title">{task.title}</h3>
          {!compact && task.description && (
            <p className="task-description">{task.description}</p>
          )}

          <div className="task-meta">
            <span className="badge" style={{ color: priority.color, backgroundColor: priority.bg }}>
              {priority.label}
            </span>
            <span className="badge status-badge" style={{ color: status.color }}>
              {status.label}
            </span>
            {task.dueDate && (
              <span className={`due-date ${isOverdue ? 'overdue' : isDueToday ? 'due-today' : ''}`}>
                📅 {isOverdue ? '⚠️ ' : ''}{format(new Date(task.dueDate), 'MMM d, yyyy')}
              </span>
            )}
            {task.tags?.map(tag => (
              <span key={tag} className="tag">#{tag}</span>
            ))}
          </div>
        </div>

        <div className="task-actions">
          <button className="icon-btn edit" onClick={() => onEdit(task)} title="Edit">✏️</button>
          <button className="icon-btn delete" onClick={handleDelete} title="Delete">🗑️</button>
        </div>
      </div>
    </div>
  );
}
