import { useEffect, useState } from 'react';

const API = '/api/tasks';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [status, setStatus] = useState('Connecting to backend...');
  const [loading, setLoading] = useState(true);

  async function loadTasks() {
    try {
      const response = await fetch(API);
      if (!response.ok) throw new Error(response.status === 503 ? 'MongoDB is not connected. Start MongoDB and restart the backend.' : 'Could not load tasks.');
      const data = await response.json();
      setTasks(data);
      setStatus('Connected to Express API and MongoDB');
    } catch (error) {
      setStatus(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadTasks(); }, []);

  async function addTask(event) {
    event.preventDefault();
    if (!title.trim()) return;
    try {
      const response = await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title })
      });
      if (!response.ok) throw new Error('Unable to add task.');
      setTitle('');
      await loadTasks();
    } catch (error) { setStatus(error.message); }
  }

  async function toggleTask(task) {
    try {
      const response = await fetch(`${API}/${task._id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: !task.completed })
      });
      if (!response.ok) throw new Error('Unable to update task.');
      await loadTasks();
    } catch (error) { setStatus(error.message); }
  }

  async function deleteTask(id) {
    try {
      const response = await fetch(`${API}/${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Unable to delete task.');
      await loadTasks();
    } catch (error) { setStatus(error.message); }
  }

  return (
    <main className="page">
      <section className="app-card">
        <p className="eyebrow">MONGODB · EXPRESS · REACT · NODE</p>
        <h1>Task Manager</h1>
        <p className="subtitle">A full-stack MERN application powered by Jenkins CI.</p>
        <div className="connection"><span className="dot" />{status}</div>
        <form onSubmit={addTask} className="task-form">
          <input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="What needs to be done?" aria-label="New task" />
          <button type="submit">Add task</button>
        </form>
        <div className="task-heading"><h2>Your tasks</h2><span>{tasks.length} total</span></div>
        {loading ? <p className="empty">Loading tasks...</p> : tasks.length === 0 ? <p className="empty">No tasks yet. Add your first task above.</p> : (
          <ul className="task-list">
            {tasks.map((task) => (
              <li key={task._id}>
                <label className={task.completed ? 'completed' : ''}>
                  <input type="checkbox" checked={task.completed} onChange={() => toggleTask(task)} />
                  {task.title}
                </label>
                <button className="delete" onClick={() => deleteTask(task._id)} aria-label={`Delete ${task.title}`}>Delete</button>
              </li>
            ))}
          </ul>
        )}
        <footer>Experiment 3 · Jenkins Build & Test Pipeline</footer>
      </section>
    </main>
  );
}
