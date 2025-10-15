import React, { useEffect, useState } from 'react';
import API from './api';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import TaskChart from './components/TaskChart';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [editing, setEditing] = useState(null);
  const [filter, setFilter] = useState('All');

  const fetchTasks = async () => {
    try {
      const res = await API.get('/tasks');
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchTasks(); }, []);

  const addTask = async (task) => {
    const res = await API.post('/tasks', task);
    setTasks(prev => [res.data, ...prev]);
  };

  const updateTask = async (id, updates) => {
    const res = await API.put(`/tasks/${id}`, updates);
    setTasks(prev => prev.map(t => t._id === id ? res.data : t));
    setEditing(null);
  };

  const deleteTask = async (id) => {
    await API.delete(`/tasks/${id}`);
    setTasks(prev => prev.filter(t => t._id !== id));
  };

  const toggleStatus = async (task) => {
    const newStatus = task.status === 'Pending' ? 'Completed' : 'Pending';
    await updateTask(task._id, { ...task, status: newStatus });
  };

  const filtered = tasks.filter(t => {
    if (filter === 'All') return true;
    return t.status === filter;
  });

  return (
    <div style={{ maxWidth: 900, margin: '24px auto', fontFamily: 'Arial, sans-serif' }}>
      <h1>Student Task Manager</h1>

      <TaskForm
        onAdd={addTask}
        editing={editing}
        onUpdate={updateTask}
        onCancel={() => setEditing(null)}
      />

      <div style={{ marginTop: 20 }}>
        <label>Filter: </label>
        <select value={filter} onChange={e => setFilter(e.target.value)}>
          <option>All</option>
          <option>Pending</option>
          <option>Completed</option>
        </select>
      </div>

      <TaskChart tasks={tasks} />

      <TaskList
        tasks={filtered}
        onEdit={setEditing}
        onDelete={deleteTask}
        onToggleStatus={toggleStatus}
      />
    </div>
  );
}
