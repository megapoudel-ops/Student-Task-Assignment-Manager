import { useTasks } from '../../context/TaskContext';
import { useAuth } from '../../context/AuthContext';
import { CheckCircle2, Clock, AlertCircle, ListTodo } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { tasks } = useTasks();
  const { user } = useAuth();
  const today = new Date().toISOString().slice(0,10);
  const total = tasks.length;
  const completed = tasks.filter(t => t.status === 'Completed').length;
  const pending = tasks.filter(t => t.status !== 'Completed').length;
  const overdue = tasks.filter(t => t.dueDate < today && t.status !== 'Completed').length;
  const todayTasks = tasks.filter(t => t.dueDate === today);
  const upcoming = [...tasks].filter(t => t.status !== 'Completed').sort((a,b)=>a.dueDate.localeCompare(b.dueDate)).slice(0,5);

  const cards = [
    { label: 'Total Tasks', value: total, icon: ListTodo, color: 'text-indigo-600' },
    { label: 'Completed', value: completed, icon: CheckCircle2, color: 'text-green-600' },
    { label: 'Pending', value: pending, icon: Clock, color: 'text-amber-600' },
    { label: 'Overdue', value: overdue, icon: AlertCircle, color: 'text-red-600' },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Welcome, {user?.name?.split(' ')[0]}</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(c => {
          const Icon = c.icon;
          return (
            <div key={c.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">{c.label}</span>
                <Icon className={c.color} size={20} />
              </div>
              <div className="mt-2 text-3xl font-bold">{c.value}</div>
            </div>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="font-semibold">Today's Tasks</h3>
          {todayTasks.length === 0 ? <p className="mt-3 text-sm text-slate-500">No tasks due today.</p> : (
            <ul className="mt-3 space-y-2">
              {todayTasks.map(t => (
                <li key={t.id} className="flex items-center justify-between rounded-lg border border-slate-100 p-3">
                  <div>
                    <div className="font-medium">{t.title}</div>
                    <div className="text-xs text-slate-500">{t.subject} · {t.dueTime}</div>
                  </div>
                  <span className={`rounded-full px-2 py-1 text-xs ${t.status==='Completed'?'bg-green-100 text-green-700':'bg-amber-100 text-amber-700'}`}>{t.priority}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="font-semibold">Upcoming Deadlines</h3>
          <ul className="mt-3 space-y-2">
            {upcoming.map(t => (
              <li key={t.id} className="flex items-center justify-between rounded-lg border border-slate-100 p-3">
                <div>
                  <div className="font-medium">{t.title}</div>
                  <div className="text-xs text-slate-500">{t.subject}</div>
                </div>
                <div className="text-xs text-slate-500">{t.dueDate}</div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex gap-3">
        <Link to="/tasks" className="rounded-lg bg-indigo-600 px-4 py-2 text-white">Add Task</Link>
        <Link to="/tasks" className="rounded-lg border border-slate-300 px-4 py-2">View All Tasks</Link>
        <Link to="/calendar" className="rounded-lg border border-slate-300 px-4 py-2">Open Calendar</Link>
      </div>
    </div>
  );
}
