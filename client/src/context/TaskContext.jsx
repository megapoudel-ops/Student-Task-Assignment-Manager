import { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from './AuthContext';

const TaskContext = createContext(null);

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  const refresh = async () => {
    setLoading(true);
    try { const r = await api.get('/tasks'); setTasks(r.data.tasks); } finally { setLoading(false); }
  };

  useEffect(() => {
    if (!user) { setTasks([]); return; }
    refresh().catch(()=>{});
  }, [user]);

  const addTask = async (task) => { await api.post('/tasks', task); await refresh(); };
  const updateTask = async (id, data) => { await api.put(`/tasks/${id}`, data); await refresh(); };
  const deleteTask = async (id) => { await api.delete(`/tasks/${id}`); await refresh(); };
  const toggleComplete = async (id, status) => {
    const t = tasks.find(x=>x.id===id||x._id===id);
    const newStatus = (t?.status === 'Completed') ? 'Pending' : 'Completed';
    await api.put(`/tasks/${id}`, { status: newStatus });
    await refresh();
  };

  // normalize _id to id
  const normalized = tasks.map(t => ({ ...t, id: t._id || t.id }));

  return (
    <TaskContext.Provider value={{ tasks: normalized, loading, addTask, updateTask, deleteTask, toggleComplete, refresh }}>
      {children}
    </TaskContext.Provider>
  );
}

export const useTasks = () => useContext(TaskContext);
