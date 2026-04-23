import { useEffect, useState } from 'react';
import API from '../api';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({ title: '', desc: '', status: 'pending' });
  const navigate = useNavigate();
  const username = localStorage.getItem('username');

  const fetchTasks = async () => {
    const res = await API.get(`/tasks/?search=${search}`);
    setTasks(res.data);
  };

  useEffect(() => { fetchTasks(); }, [search]);

  const addTask = async () => {
    if (!form.title.trim()) return;
    await API.post('/tasks/', form);
    setForm({ title: '', desc: '', status: 'pending' });
    fetchTasks();
  };

  const updateStatus = async (id, newStatus) => {
    await API.put(`/tasks/${id}/`, { status: newStatus });
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await API.delete(`/tasks/${id}/`);
    fetchTasks();
  };

  const logout = () => {
    localStorage.clear();
    navigate('/');
  };

  const statusColor = (s) => s === 'completed' ? '#22c55e' : s === 'in_progress' ? '#f59e0b' : '#6b7280';

  return (
    <div style={styles.container}>

      {/* Header */}
      <div style={styles.header}>
        <h2 style={{ margin: 0 }}>🗂️ Task Dashboard</h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span style={{ color: '#fbe1e1' }}>👤 {username}</span>
          <button onClick={logout} style={styles.logoutBtn}>Logout</button>
        </div>
      </div>

      {/* Add Task */}
      <div style={styles.card}>
        <h3 style={{ margin: '0 0 0.8rem' }}>+ Add New Task</h3>
        <input
          placeholder="Task Title *"
          value={form.title}
          style={styles.input}
          onChange={e => setForm({ ...form, title: e.target.value })}
        />
        <input
          placeholder="Description (optional)"
          value={form.description}
          style={styles.input}
          onChange={e => setForm({ ...form, description: e.target.value })}
        />
        <select
          value={form.status}
          style={styles.input}
          onChange={e => setForm({ ...form, status: e.target.value })}
        >
          <option value="pending">Pending</option>
          <option value="in_progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
        <button onClick={addTask} style={styles.addBtn}>Add Task</button>
      </div>

      {/* Search */}
      <input
        placeholder="🔍 Search tasks by title..."
        value={search}
        style={{ ...styles.input, marginBottom: '1rem' }}
        onChange={e => setSearch(e.target.value)}
      />

      {/* Task Count */}
      <p style={{ color: '#888', marginBottom: '0.5rem' }}>{tasks.length} task(s) found</p>

      {/* Task List */}
      {tasks.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#aaa', marginTop: '2rem' }}>No tasks yet. Add one above!</p>
      ) : (
        tasks.map(task => (
          <div key={task.id} style={styles.taskCard}>
            <div style={{ flex: 1 }}>
              <strong style={{ fontSize: '15px' }}>{task.title}</strong>
              {task.description && (
                <p style={{ margin: '4px 0 0', color: '#666', fontSize: '13px' }}>{task.description}</p>
              )}
              <span style={{ ...styles.badge, background: statusColor(task.status) }}>
                {task.status.replace('_', ' ')}
              </span>
            </div>
            <div style={styles.actions}>
              <select
                value={task.status}
                onChange={e => updateStatus(task.id, e.target.value)}
                style={styles.select}
              >
                <option value="pending">Pending</option>
                <option value="in_progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
              <button onClick={() => deleteTask(task.id)} style={styles.deleteBtn}>🗑️ Delete</button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

const styles = {
  container: { maxWidth: '750px', margin: '0 auto', padding: '2rem', fontFamily: 'sans-serif' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', background: '#009688', padding: '1rem 1.5rem', borderRadius: '10px', color: '#fff' },
  card: { background: '#fff', padding: '1.2rem', borderRadius: '10px', marginBottom: '1.5rem', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', display: 'flex', flexDirection: 'column', gap: '0.6rem' },
  input: { padding: '0.65rem', borderRadius: '6px', border: '1px solid #ddd', fontSize: '14px', width: '100%', boxSizing: 'border-box' },
  addBtn: { padding: '0.65rem', background: '#009688', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' },
  taskCard: { background: '#fff', padding: '1rem 1.2rem', borderRadius: '10px', marginBottom: '0.8rem', boxShadow: '0 2px 8px rgba(0,0,0,0.07)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' },
  actions: { display: 'flex', gap: '0.5rem', alignItems: 'center', flexShrink: 0 },
  select: { padding: '0.4rem 0.6rem', borderRadius: '6px', border: '1px solid #ddd', fontSize: '13px' },
  deleteBtn: { background: '#ef4444', color: '#fff', border: 'none', padding: '0.4rem 0.7rem', borderRadius: '6px', cursor: 'pointer', fontSize: '13px' },
  logoutBtn: { background: '#fff', color: '#4f46e5', border: 'none', padding: '0.4rem 0.9rem', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' },
  badge: { display: 'inline-block', marginTop: '6px', padding: '2px 8px', borderRadius: '20px', color: '#fff', fontSize: '11px', textTransform: 'capitalize' },
};