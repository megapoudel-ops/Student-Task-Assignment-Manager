import { useState } from 'react';
import { useTasks } from '../../context/TaskContext';
import { Search, Plus, Trash2, Edit2, Check } from 'lucide-react';
import { subjects } from '../../mocks/data';

export default function Tasks() {
  const { tasks, addTask, updateTask, deleteTask, toggleComplete } = useTasks();
  const [q, setQ] = useState('');
  const [subject, setSubject] = useState('');
  const [status, setStatus] = useState('');
  const [priority, setPriority] = useState('');
  const [sort, setSort] = useState('deadline');
  const [modal, setModal] = useState(null); // null | {task?}
  const [form, setForm] = useState({ title:'', description:'', subject: subjects[0], dueDate:'', dueTime:'', priority:'Medium', status:'Pending' });
  const [confirm, setConfirm] = useState(null);

  const openNew = () => { setForm({ title:'', description:'', subject: subjects[0], dueDate:'', dueTime:'', priority:'Medium', status:'Pending' }); setModal({}); };
  const openEdit = (t) => { setForm({ ...t }); setModal({ task: t }); };

  const save = () => {
    if (!form.title || !form.dueDate) return;
    if (modal.task) updateTask(modal.task.id, form);
    else addTask(form);
    setModal(null);
  };

  let list = tasks.filter(t =>
    (!q || t.title.toLowerCase().includes(q.toLowerCase())) &&
    (!subject || t.subject === subject) &&
    (!status || t.status === status) &&
    (!priority || t.priority === priority)
  );
  if (sort === 'deadline') list = [...list].sort((a,b)=>a.dueDate.localeCompare(b.dueDate));
  if (sort === 'priority') { const r={High:0,Medium:1,Low:2}; list=[...list].sort((a,b)=>r[a.priority]-r[b.priority]); }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-2.5 text-slate-400" size={16} />
          <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search tasks..." className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3" />
        </div>
        <select value={subject} onChange={e=>setSubject(e.target.value)} className="rounded-lg border border-slate-300 py-2 px-3"><option value="">All subjects</option>{subjects.map(s=><option key={s}>{s}</option>)}</select>
        <select value={status} onChange={e=>setStatus(e.target.value)} className="rounded-lg border border-slate-300 py-2 px-3"><option value="">All status</option><option>Pending</option><option>In Progress</option><option>Completed</option></select>
        <select value={priority} onChange={e=>setPriority(e.target.value)} className="rounded-lg border border-slate-300 py-2 px-3"><option value="">All priority</option><option>Low</option><option>Medium</option><option>High</option></select>
        <select value={sort} onChange={e=>setSort(e.target.value)} className="rounded-lg border border-slate-300 py-2 px-3"><option value="deadline">Sort: Deadline</option><option value="priority">Sort: Priority</option></select>
        <button onClick={()=>{setQ('');setSubject('');setStatus('');setPriority('');}} className="rounded-lg border border-slate-300 px-3 py-2">Reset</button>
        <button onClick={openNew} className="flex items-center gap-1 rounded-lg bg-indigo-600 px-3 py-2 text-white"><Plus size={16}/>Add</button>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left">
            <tr>
              <th className="p-3">Title</th><th className="p-3">Subject</th><th className="p-3">Due</th><th className="p-3">Priority</th><th className="p-3">Status</th><th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {list.length===0 && <tr><td colSpan={6} className="p-6 text-center text-slate-500">No tasks found.</td></tr>}
            {list.map(t => (
              <tr key={t.id} className="border-t border-slate-100">
                <td className="p-3 font-medium">{t.title}</td>
                <td className="p-3">{t.subject}</td>
                <td className="p-3">{t.dueDate} {t.dueTime}</td>
                <td className="p-3">{t.priority}</td>
                <td className="p-3">{t.status}</td>
                <td className="p-3">
                  <div className="flex gap-2">
                    <button onClick={()=>toggleComplete(t.id)} title="Toggle complete" className="rounded p-1 hover:bg-slate-100"><Check size={16}/></button>
                    <button onClick={()=>openEdit(t)} className="rounded p-1 hover:bg-slate-100"><Edit2 size={16}/></button>
                    <button onClick={()=>setConfirm(t.id)} className="rounded p-1 text-red-600 hover:bg-red-50"><Trash2 size={16}/></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6">
            <h3 className="text-lg font-semibold">{modal.task?'Edit Task':'New Task'}</h3>
            <div className="mt-4 space-y-3">
              <input placeholder="Title" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} className="w-full rounded-lg border border-slate-300 px-3 py-2" />
              <textarea placeholder="Description" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} className="w-full rounded-lg border border-slate-300 px-3 py-2" />
              <select value={form.subject} onChange={e=>setForm({...form,subject:e.target.value})} className="w-full rounded-lg border border-slate-300 px-3 py-2">{subjects.map(s=><option key={s}>{s}</option>)}</select>
              <div className="grid grid-cols-2 gap-3">
                <input type="date" value={form.dueDate} onChange={e=>setForm({...form,dueDate:e.target.value})} className="rounded-lg border border-slate-300 px-3 py-2" />
                <input type="time" value={form.dueTime} onChange={e=>setForm({...form,dueTime:e.target.value})} className="rounded-lg border border-slate-300 px-3 py-2" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <select value={form.priority} onChange={e=>setForm({...form,priority:e.target.value})} className="rounded-lg border border-slate-300 px-3 py-2"><option>Low</option><option>Medium</option><option>High</option></select>
                <select value={form.status} onChange={e=>setForm({...form,status:e.target.value})} className="rounded-lg border border-slate-300 px-3 py-2"><option>Pending</option><option>In Progress</option><option>Completed</option></select>
              </div>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button onClick={()=>setModal(null)} className="rounded-lg border border-slate-300 px-4 py-2">Cancel</button>
              <button onClick={save} className="rounded-lg bg-indigo-600 px-4 py-2 text-white">Save</button>
            </div>
          </div>
        </div>
      )}

      {confirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6">
            <h3 className="font-semibold">Delete task?</h3>
            <p className="mt-2 text-sm text-slate-600">This action cannot be undone.</p>
            <div className="mt-5 flex justify-end gap-2">
              <button onClick={()=>setConfirm(null)} className="rounded-lg border border-slate-300 px-4 py-2">Cancel</button>
              <button onClick={()=>{deleteTask(confirm);setConfirm(null);}} className="rounded-lg bg-red-600 px-4 py-2 text-white">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
