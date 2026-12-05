import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';

export default function Profile() {
  const { user, updateProfile, changePassword, logout } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [msg, setMsg] = useState('');
  const [cur, setCur] = useState('');
  const [nw, setNw] = useState('');
  const [cpMsg, setCpMsg] = useState('');

  const saveProfile = (e) => { e.preventDefault(); updateProfile({ name, email }); setMsg('Profile updated.'); };
  const savePw = async (e) => { e.preventDefault(); if (nw.length < 6) { setCpMsg('Password too short.'); return; } await changePassword(cur, nw); setCpMsg('Password changed.'); setCur(''); setNw(''); };

  return (
    <div className="space-y-6 max-w-2xl">
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <h3 className="font-semibold">Profile</h3>
        <form onSubmit={saveProfile} className="mt-4 space-y-3">
          <input value={name} onChange={e=>setName(e.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2" placeholder="Name" />
          <input value={email} onChange={e=>setEmail(e.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2" placeholder="Email" />
          {msg && <p className="text-sm text-green-600">{msg}</p>}
          <button className="rounded-lg bg-indigo-600 px-4 py-2 text-white">Save</button>
        </form>
      </div>
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <h3 className="font-semibold">Change Password</h3>
        <form onSubmit={savePw} className="mt-4 space-y-3">
          <input type="password" value={cur} onChange={e=>setCur(e.target.value)} placeholder="Current password" className="w-full rounded-lg border border-slate-300 px-3 py-2" />
          <input type="password" value={nw} onChange={e=>setNw(e.target.value)} placeholder="New password" className="w-full rounded-lg border border-slate-300 px-3 py-2" />
          {cpMsg && <p className="text-sm text-green-600">{cpMsg}</p>}
          <button className="rounded-lg bg-indigo-600 px-4 py-2 text-white">Update Password</button>
        </form>
      </div>
      <button onClick={()=>{logout();}} className="rounded-lg border border-red-300 px-4 py-2 text-red-600">Logout</button>
    </div>
  );
}
