import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTasks } from '../hooks/useTasks';
import TaskCard from '../components/TaskCard';
import TaskModal from '../components/TaskModal';
import StatsBar from '../components/StatsBar';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const { tasks, stats, loading, fetchTasks, createTask, updateTask, deleteTask } = useTasks();

  const [filters, setFilters] = useState({ status: 'all', priority: 'all', search: '', sort: 'createdAt' });
  const [showModal, setShowModal] = useState(false);
  const [editTask, setEditTask] = useState(null);
  const [view, setView] = useState('list'); // 'list' | 'kanban'

  const loadTasks = useCallback(() => {
    fetchTasks(filters);
  }, [filters, fetchTasks]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const openCreate = () => { setEditTask(null); setShowModal(true); };
  const openEdit = (task) => { setEditTask(task); setShowModal(true); };

  const handleSave = async (data) => {
    if (editTask) {
      await updateTask(editTask._id, data);
    } else {
      await createTask(data);
    }
    setShowModal(false);
  };

  const handleStatusToggle = async (task) => {
    const nextStatus = task.status === 'todo' ? 'in-progress'
      : task.status === 'in-progress' ? 'completed' : 'todo';
    await updateTask(task._id, { status: nextStatus });
  };

  const kanbanColumns = [
    { key: 'todo', label: '📋 To Do', color: '#6366f1' },
    { key: 'in-progress', label: '⚡ In Progress', color: '#f59e0b' },
    { key: 'completed', label: '✅ Completed', color: '#10b981' }
  ];

  return (
    <div className="dashboard">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <span className="logo-icon">✓</span>
          <span className="logo-text">TaskFlow</span>
        </div>
        <nav className="sidebar-nav">
          <button className="nav-item active">🏠 Dashboard</button>
          <button className="nav-item" onClick={() => handleFilterChange('status', 'todo')}>📋 To Do</button>
          <button className="nav-item" onClick={() => handleFilterChange('status', 'in-progress')}>⚡ In Progress</button>
          <button className="nav-item" onClick={() => handleFilterChange('status', 'completed')}>✅ Completed</button>
        </nav>
        <div className="sidebar-footer">
          <div className="user-info">
            <div className="user-avatar">{user?.name?.charAt(0).toUpperCase()}</div>
            <div>
              <div className="user-name">{user?.name}</div>
              <div className="user-email">{user?.email}</div>
            </div>
          </div>
          <button className="btn-logout" onClick={logout}>Sign Out</button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="dash-header">
          <div>
            <h1>My Tasks</h1>
            <p>Welcome back, {user?.name?.split(' ')[0]}!</p>
          </div>
          <button className="btn-primary" onClick={openCreate}>+ New Task</button>
        </header>

        <StatsBar stats={stats} />

        {/* Filters & View Toggle */}
        <div className="controls-bar">
          <div className="filters">
            <input
              type="text"
              placeholder="🔍 Search tasks..."
              value={filters.search}
              onChange={e => handleFilterChange('search', e.target.value)}
              className="search-input"
            />
            <select value={filters.status} onChange={e => handleFilterChange('status', e.target.value)}>
              <option value="all">All Status</option>
              <option value="todo">To Do</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
            <select value={filters.priority} onChange={e => handleFilterChange('priority', e.target.value)}>
              <option value="all">All Priority</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
            <select value={filters.sort} onChange={e => handleFilterChange('sort', e.target.value)}>
              <option value="createdAt">Newest First</option>
              <option value="dueDate">Due Date</option>
              <option value="priority">Priority</option>
              <option value="title">Title A-Z</option>
            </select>
          </div>
          <div className="view-toggle">
            <button className={view === 'list' ? 'active' : ''} onClick={() => setView('list')}>☰ List</button>
            <button className={view === 'kanban' ? 'active' : ''} onClick={() => setView('kanban')}>⊞ Board</button>
          </div>
        </div>

        {/* Task Content */}
        {loading ? (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Loading tasks...</p>
          </div>
        ) : tasks.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <h3>No tasks found</h3>
            <p>Create your first task to get started</p>
            <button className="btn-primary" onClick={openCreate}>+ Add Task</button>
          </div>
        ) : view === 'list' ? (
          <div className="task-list">
            {tasks.map(task => (
              <TaskCard
                key={task._id}
                task={task}
                onEdit={openEdit}
                onDelete={deleteTask}
                onStatusToggle={handleStatusToggle}
              />
            ))}
          </div>
        ) : (
          <div className="kanban-board">
            {kanbanColumns.map(col => (
              <div key={col.key} className="kanban-col">
                <div className="kanban-col-header" style={{ borderColor: col.color }}>
                  <span>{col.label}</span>
                  <span className="kanban-count">
                    {tasks.filter(t => t.status === col.key).length}
                  </span>
                </div>
                <div className="kanban-tasks">
                  {tasks.filter(t => t.status === col.key).map(task => (
                    <TaskCard
                      key={task._id}
                      task={task}
                      onEdit={openEdit}
                      onDelete={deleteTask}
                      onStatusToggle={handleStatusToggle}
                      compact
                    />
                  ))}
                  {tasks.filter(t => t.status === col.key).length === 0 && (
                    <div className="kanban-empty">No tasks here</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Task Modal */}
      {showModal && (
        <TaskModal
          task={editTask}
          onSave={handleSave}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
}
