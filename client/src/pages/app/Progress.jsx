import { useTasks } from '../../context/TaskContext';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

export default function Progress() {
  const { tasks } = useTasks();
  const total = tasks.length;
  const completed = tasks.filter(t => t.status === 'Completed').length;
  const pending = tasks.filter(t => t.status !== 'Completed').length;
  const overdue = tasks.filter(t => t.dueDate < new Date().toISOString().slice(0,10) && t.status !== 'Completed').length;
  const pct = total ? Math.round((completed / total) * 100) : 0;

  const pieData = [
    { name: 'Completed', value: completed },
    { name: 'Pending', value: pending },
  ];
  const colors = ['#22c55e', '#f59e0b'];

  const subjects = [...new Set(tasks.map(t => t.subject))];
  const subjectData = subjects.map(s => {
    const ts = tasks.filter(t => t.subject === s);
    const c = ts.filter(t => t.status === 'Completed').length;
    return { subject: s, completed: c, total: ts.length, pct: ts.length ? Math.round(c/ts.length*100) : 0 };
  });

  const priorityData = ['Low','Medium','High'].map(p => ({ priority: p, count: tasks.filter(t=>t.priority===p).length }));

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5"><div className="text-sm text-slate-500">Completion</div><div className="text-3xl font-bold">{pct}%</div></div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5"><div className="text-sm text-slate-500">Completed</div><div className="text-3xl font-bold">{completed}</div></div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5"><div className="text-sm text-slate-500">Pending</div><div className="text-3xl font-bold">{pending}</div></div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5"><div className="text-sm text-slate-500">Overdue</div><div className="text-3xl font-bold">{overdue}</div></div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <h3 className="mb-3 font-semibold">Completion Split</h3>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={pieData} dataKey="value" nameKey="name" outerRadius={90}>
                {pieData.map((_,i)=><Cell key={i} fill={colors[i]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <h3 className="mb-3 font-semibold">Subject Progress</h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={subjectData}>
              <XAxis dataKey="subject" tick={{fontSize:10}} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="pct" fill="#4f46e5" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <h3 className="mb-3 font-semibold">Priority Workload</h3>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={priorityData}>
            <XAxis dataKey="priority" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="count" fill="#f59e0b" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
