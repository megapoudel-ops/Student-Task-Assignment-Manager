import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Eye, EyeOff } from 'lucide-react';

export default function Register() {
  const { register, loading } = useAuth();
  const nav = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const submit = async (e) => {
    e.preventDefault();
    setError('');
    if (!name || !email || !password || !confirm) { setError('All fields are required.'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError('Invalid email format.'); return; }
    if (password.length < 6) { setError('Password must be at least 6 characters.'); return; }
    if (password !== confirm) { setError('Passwords do not match.'); return; }
    try { await register(name, email, password); nav('/dashboard'); } catch (err) { setError(err.message); }
  };
  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <h1 className="text-2xl font-bold">Create Account</h1>
      <form onSubmit={submit} className="mt-6 space-y-4">
        <div><label className="text-sm font-medium">Full name</label><input value={name} onChange={e=>setName(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" /></div>
        <div><label className="text-sm font-medium">Email</label><input type="email" value={email} onChange={e=>setEmail(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" /></div>
        <div>
          <label className="text-sm font-medium">Password</label>
          <div className="relative mt-1">
            <input type={show?'text':'password'} value={password} onChange={e=>setPassword(e.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2 pr-10" />
            <button type="button" onClick={()=>setShow(!show)} className="absolute right-2 top-2 text-slate-500"><Eye size={18}/></button>
          </div>
        </div>
        <div><label className="text-sm font-medium">Confirm password</label><input type="password" value={confirm} onChange={e=>setConfirm(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" /></div>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button disabled={loading} className="w-full rounded-lg bg-indigo-600 py-2 font-medium text-white disabled:opacity-60">{loading?'Creating...':'Register'}</button>
      </form>
      <p className="mt-4 text-sm">Already have account? <Link to="/login" className="text-indigo-600">Login</Link></p>
    </div>
  );
}
