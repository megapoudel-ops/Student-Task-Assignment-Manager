import { Link } from 'react-router-dom';
import { CheckCircle2, CalendarDays, BarChart3, FolderKanban, Clock, Target } from 'lucide-react';

const features = [
  { icon: CheckCircle2, title: 'Smart Task Management', desc: 'Create, edit, and organize academic tasks with priorities and statuses.' },
  { icon: Clock, title: 'Deadline Tracking', desc: 'Never miss a due date with clear deadline visibility.' },
  { icon: CalendarDays, title: 'Study Calendar', desc: 'Visualize your workload across days and weeks.' },
  { icon: BarChart3, title: 'Academic Progress Tracking', desc: 'Track completion and stay motivated.' },
  { icon: FolderKanban, title: 'Subject Organization', desc: 'Group tasks by subject for clarity.' },
  { icon: Target, title: 'Productivity Overview', desc: 'See what needs attention today at a glance.' },
];

export default function Landing() {
  return (
    <div>
      <section className="mx-auto max-w-7xl px-4 py-16 md:py-24">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Take Control of Your Academic Life.</h1>
            <p className="mt-4 text-lg text-slate-600">Organize your assignments, manage deadlines, and track your academic progress — all in one simple and intuitive website.</p>
            <div className="mt-6 flex gap-3">
              <Link to="/register" className="rounded-lg bg-indigo-600 px-5 py-3 font-medium text-white hover:bg-indigo-700">Get Started</Link>
              <a href="#features" className="rounded-lg border border-slate-300 px-5 py-3 font-medium hover:bg-slate-50">Explore Features</a>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
            <div className="grid grid-cols-2 gap-3">
              {['Total Tasks 12','Completed 7','Pending 4','Overdue 1'].map(x => (
                <div key={x} className="rounded-xl bg-white p-4 shadow-sm"><div className="text-sm text-slate-500">{x.split(' ')[0]} {x.split(' ')[1]}</div><div className="text-2xl font-bold">{x.split(' ')[2]}</div></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-center text-3xl font-bold">Features</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(f => {
              const Icon = f.icon;
              return (
                <div key={f.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <Icon className="text-indigo-600" />
                  <h3 className="mt-3 font-semibold">{f.title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="how" className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="text-center text-3xl font-bold">How It Works</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-4">
          {['Create your account','Add your academic tasks','Organize deadlines and priorities','Track your progress'].map((s,i) => (
            <div key={s} className="rounded-2xl border border-slate-200 p-6 text-center">
              <div className="mx-auto grid h-10 w-10 place-items-center rounded-full bg-indigo-600 text-white">{i+1}</div>
              <p className="mt-3 font-medium">{s}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-indigo-600 py-16 text-white">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="text-3xl font-bold">Ready to study smarter?</h2>
          <p className="mt-3 text-indigo-100">Start organizing your academic life today.</p>
          <Link to="/register" className="mt-6 inline-block rounded-lg bg-white px-6 py-3 font-medium text-indigo-600">Get Started</Link>
        </div>
      </section>
    </div>
  );
}
