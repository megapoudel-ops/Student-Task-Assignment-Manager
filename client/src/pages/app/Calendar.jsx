import { useState } from 'react';
import { useTasks } from '../../context/TaskContext';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Calendar() {
  const { tasks } = useTasks();
  const [cursor, setCursor] = useState(new Date());
  const [selected, setSelected] = useState(null);
  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const first = new Date(year, month, 1);
  const last = new Date(year, month + 1, 0);
  const startDay = first.getDay();
  const days = [];
  for (let i = 0; i < startDay; i++) days.push(null);
  for (let d = 1; d <= last.getDate(); d++) days.push(new Date(year, month, d));
  const tasksFor = (date) => tasks.filter(t => t.dueDate === date.toISOString().slice(0,10));

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <button onClick={() => setCursor(new Date(year, month - 1, 1))} className="rounded-lg border border-slate-300 p-2"><ChevronLeft size={18}/></button>
        <h2 className="text-lg font-semibold">{cursor.toLocaleString('default', { month: 'long' })} {year}</h2>
        <button onClick={() => setCursor(new Date(year, month + 1, 1))} className="rounded-lg border border-slate-300 p-2"><ChevronRight size={18}/></button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-xs font-medium text-slate-500">
        {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d => <div key={d} className="py-2">{d}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {days.map((d, i) => {
          if (!d) return <div key={i} />;
          const ts = tasksFor(d);
          const isToday = d.toISOString().slice(0,10) === new Date().toISOString().slice(0,10);
          return (
            <div key={i} className={`min-h-[80px] rounded-lg border p-1 ${isToday ? 'border-indigo-400 bg-indigo-50' : 'border-slate-200 bg-white'}`}>
              <div className="text-xs font-medium">{d.getDate()}</div>
              <div className="mt-1 space-y-1">
                {ts.map(t => (
                  <button key={t.id} onClick={() => setSelected(t)} className={`block w-full truncate rounded px-1 text-left text-[10px] ${t.status==='Completed'?'bg-green-100 text-green-700': t.dueDate < new Date().toISOString().slice(0,10) && t.status!=='Completed'?'bg-red-100 text-red-700':'bg-amber-100 text-amber-700'}`}>
                    {t.title}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6">
            <h3 className="text-lg font-semibold">{selected.title}</h3>
            <p className="mt-2 text-sm text-slate-600">{selected.description}</p>
            <div className="mt-3 text-sm"><b>Subject:</b> {selected.subject}</div>
            <div className="text-sm"><b>Due:</b> {selected.dueDate} {selected.dueTime}</div>
            <div className="text-sm"><b>Priority:</b> {selected.priority}</div>
            <div className="text-sm"><b>Status:</b> {selected.status}</div>
            <button onClick={()=>setSelected(null)} className="mt-5 rounded-lg bg-indigo-600 px-4 py-2 text-white">Close</button>
          </div>
        </div>
      )}
    </div>
  );
}
