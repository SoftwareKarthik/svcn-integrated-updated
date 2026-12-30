import React, { useState } from 'react';
import { Lock, Mail, ArrowLeft, ArrowRight, X } from 'lucide-react';
import { apiFetch, setToken } from '../api';
import { User } from '../types';
import { SvcnLogo } from './SvcnLogo';

interface LoginPageProps {
  onLogin: (user: User) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [signInMsg, setSignInMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [showRegister, setShowRegister] = useState(false);
  const [regForm, setRegForm] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    role: 'Applicant',
    company_name: '',
    department_applied: 'CSE',
  });

  const [showReset, setShowReset] = useState(false);
  const [changeMode, setChangeMode] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [resetForm, setResetForm] = useState({ email: '', code: '', new_password: '' });
  const [codeRequested, setCodeRequested] = useState(false);
  const [resetBusy, setResetBusy] = useState(false);
  const [resetError, setResetError] = useState('');
  const [resetMsg, setResetMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await apiFetch<{ access_token: string; user: User }>('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      setToken(data.access_token);
      onLogin(data.user);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await apiFetch<{ access_token: string; user: User }>('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify(regForm),
      });
      setToken(data.access_token);
      setShowRegister(false);
      onLogin(data.user);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const openPasswordDialog = (change: boolean) => {
    setError('');
    setResetMsg('');
    setResetError('');
    setChangeMode(change);
    setCurrentPassword('');
    setCodeRequested(false);
    setResetForm({ email, code: '', new_password: '' });
    setShowReset(true);
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setResetBusy(true);
    setResetError('');
    try {
      const endpoint = changeMode
        ? '/api/auth/reset-password'
        : codeRequested ? '/api/auth/forgot-password/confirm' : '/api/auth/forgot-password';
      const payload = changeMode
        ? { email: resetForm.email, current_password: currentPassword, new_password: resetForm.new_password }
        : codeRequested ? resetForm : { email: resetForm.email };
      const result = await apiFetch<{ message: string }>(endpoint, {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      if (changeMode || codeRequested) {
        setCurrentPassword('');
        setEmail(resetForm.email);
        setPassword('');
        setSignInMsg(result.message);
        setResetForm({ email: '', code: '', new_password: '' });
        setShowReset(false);
      } else {
        setResetMsg(result.message);
        setCodeRequested(true);
      }
    } catch (err) {
      setResetError(err instanceof Error ? err.message : 'Password recovery failed');
    } finally {
      setResetBusy(false);
    }
  };

  return (
    <main className="relative isolate grid min-h-screen place-items-center overflow-hidden bg-[#111C35] px-4 py-8 sm:px-6">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `linear-gradient(rgba(10, 19, 38, .56), rgba(10, 19, 38, .72)), url('/img/svcn-college-building.jpg')` }}
      />
      <div className="w-full max-w-[420px]">
        <a href="/" className="mb-3 inline-flex items-center gap-2 rounded-sm text-sm font-medium text-slate-200 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4">
          <ArrowLeft className="size-4" aria-hidden="true" /> College website
        </a>

        <section aria-labelledby="erp-sign-in" className="overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-white/15">
          <div className="flex items-center gap-3 border-b border-slate-200 bg-slate-50 px-5 py-4 sm:px-7">
            <SvcnLogo className="size-11 shrink-0 object-contain" />
            <p className="text-sm font-semibold leading-snug text-[#111C35]">Sree Venkateswara College of Engineering</p>
          </div>

          <div className="px-5 py-5 sm:px-7 sm:py-6">
            <h1 id="erp-sign-in" className="text-2xl font-bold tracking-tight text-[#111C35]">Sign in to SVCN ERP</h1>
            <p className="mt-1 text-sm text-slate-600">Use your registered email and password.</p>

            {signInMsg && <p role="status" className="mt-3 rounded-md bg-emerald-50 p-2 text-sm text-emerald-800">{signInMsg}</p>}
            {error && !showRegister && <p role="alert" className="mt-3 rounded-md bg-red-50 p-2 text-sm text-[#A82424]">{error}</p>}

            <form onSubmit={handleSubmit} className="mt-4 grid gap-3">
              <div>
                <label htmlFor="portal-email" className="mb-1 block text-sm font-medium text-slate-700">Email address</label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-500" aria-hidden="true" />
                  <input id="portal-email" type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)}
                    className="h-10 w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 text-sm text-[#111C35] outline-none focus:border-[#A82424] focus:ring-2 focus:ring-[#A82424]/20"
                    placeholder="name@svcn.ac.in" />
                </div>
              </div>
              <div>
                <label htmlFor="portal-password" className="mb-1 block text-sm font-medium text-slate-700">Password</label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-500" aria-hidden="true" />
                  <input id="portal-password" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)}
                    className="h-10 w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 text-sm text-[#111C35] outline-none focus:border-[#A82424] focus:ring-2 focus:ring-[#A82424]/20" />
                </div>
              </div>
              <button type="submit" disabled={loading} className="mt-1 inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#A82424] px-4 text-sm font-semibold text-white hover:bg-[#8E1C1C] disabled:cursor-wait disabled:opacity-60">
                {loading ? 'Signing in…' : 'Sign in'} <ArrowRight className="size-4" aria-hidden="true" />
              </button>
            </form>

            <div className="mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm" role="group" aria-label="Password help">
              <button type="button" onClick={() => openPasswordDialog(false)} className="cursor-pointer rounded-sm font-semibold text-[#A82424] hover:underline">Forgot password?</button>
              <button type="button" onClick={() => openPasswordDialog(true)} className="cursor-pointer rounded-sm font-medium text-slate-600 hover:underline">Change password</button>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3 text-sm">
              <span className="text-slate-600">Applicants and recruiters</span>
              <button type="button" onClick={() => {
                setError('');
                setShowRegister(true);
              }} className="cursor-pointer rounded-sm font-semibold text-[#A82424] hover:underline">Create account</button>
            </div>
          </div>
        </section>
      </div>


      {/* Registration Modal (Applicant / Recruiter) */}
      {showRegister && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl overflow-hidden">
            <div className="bg-[#111C35] text-white px-5 py-4 flex items-center justify-between">
              <h3 className="text-sm font-bold">Register Portal Account</h3>
              <button onClick={() => { setShowRegister(false); setError(''); }} className="text-slate-300 hover:text-white cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleRegister} className="max-h-[75vh] overflow-y-auto p-5 space-y-3 text-xs">
              {error && <p role="alert" className="rounded bg-red-50 p-2 text-[#A82424]">{error}</p>}
              <div>
                <label className="font-semibold text-slate-600">Account Type</label>
                <select
                  value={regForm.role}
                  onChange={(e) => setRegForm({ ...regForm, role: e.target.value })}
                  className="w-full mt-1 px-3 py-2 border border-slate-200 rounded-lg bg-white"
                >
                  <option value="Applicant">Admission Applicant (B.Tech / PG)</option>
                  <option value="Recruiter">Campus Recruiter / Company HR</option>
                </select>
              </div>
              <div>
                <label className="font-semibold text-slate-600">Full Name *</label>
                <input required value={regForm.name} onChange={(e) => setRegForm({ ...regForm, name: e.target.value })} className="w-full mt-1 px-3 py-2 border border-slate-200 rounded-lg" />
              </div>
              <div>
                <label className="font-semibold text-slate-600">Email *</label>
                <input type="email" required value={regForm.email} onChange={(e) => setRegForm({ ...regForm, email: e.target.value })} className="w-full mt-1 px-3 py-2 border border-slate-200 rounded-lg" />
              </div>
              <div>
                <label className="font-semibold text-slate-600">Phone *</label>
                <input required value={regForm.phone} onChange={(e) => setRegForm({ ...regForm, phone: e.target.value })} className="w-full mt-1 px-3 py-2 border border-slate-200 rounded-lg" />
              </div>
              {regForm.role === 'Recruiter' ? (
                <div>
                  <label className="font-semibold text-slate-600">Company Name *</label>
                  <input required value={regForm.company_name} onChange={(e) => setRegForm({ ...regForm, company_name: e.target.value })} className="w-full mt-1 px-3 py-2 border border-slate-200 rounded-lg" />
                </div>
              ) : (
                <div>
                  <label className="font-semibold text-slate-600">Preferred Department</label>
                  <select value={regForm.department_applied} onChange={(e) => setRegForm({ ...regForm, department_applied: e.target.value })} className="w-full mt-1 px-3 py-2 border border-slate-200 rounded-lg bg-white">
                    {['CSE', 'ECE', 'EEE', 'MECH', 'CIVIL', 'IT', 'AI&DS'].map((d) => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
              )}
              <div>
                <label className="font-semibold text-slate-600">Password (min 6 chars) *</label>
                <input type="password" minLength={6} required value={regForm.password} onChange={(e) => setRegForm({ ...regForm, password: e.target.value })} className="w-full mt-1 px-3 py-2 border border-slate-200 rounded-lg" />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => { setShowRegister(false); setError(''); }} className="px-4 py-2 rounded-lg border border-slate-200 font-semibold cursor-pointer">Cancel</button>
                <button type="submit" disabled={loading} className="px-4 py-2 rounded-lg bg-[#A82424] text-white font-semibold cursor-pointer">Create Account</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showReset && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4">
          <section role="dialog" aria-modal="true" aria-labelledby="recovery-title" className="w-full max-w-sm rounded-xl bg-white p-5 shadow-xl">
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2 id="recovery-title" className="text-lg font-bold text-[#111C35]">{changeMode ? 'Change password' : 'Forgot password?'}</h2>
              <button type="button" aria-label="Close password dialog" disabled={resetBusy} onClick={() => { setCurrentPassword(''); setShowReset(false); }} className="p-1"><X className="size-5" /></button>
            </div>
            <form onSubmit={handlePasswordSubmit} className="space-y-3 text-sm">
              {resetMsg && <p role="status" className="rounded bg-slate-100 p-2">{resetMsg}</p>}
              {resetError && <p role="alert" className="rounded bg-red-50 p-2 text-[#A82424]">{resetError}</p>}
              <label className="block">Registered email
                <input autoFocus type="email" required autoComplete="email" readOnly={codeRequested} value={resetForm.email} onChange={(e) => setResetForm({ ...resetForm, email: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 p-2" />
              </label>
              {changeMode && <>
                <label className="block">Current password
                  <input type="password" autoComplete="current-password" required value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 p-2" />
                </label>
                <label className="block">New password
                  <input type="password" autoComplete="new-password" minLength={8} maxLength={72} required value={resetForm.new_password} onChange={(e) => setResetForm({ ...resetForm, new_password: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 p-2" />
                </label>
              </>}
              {!changeMode && codeRequested && <>
                <label className="block">6-digit email code
                  <input type="text" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} required value={resetForm.code} onChange={(e) => setResetForm({ ...resetForm, code: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 p-2" />
                </label>
                <label className="block">New password
                  <input type="password" autoComplete="new-password" minLength={8} maxLength={72} required value={resetForm.new_password} onChange={(e) => setResetForm({ ...resetForm, new_password: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 p-2" />
                </label>
                <button type="button" disabled={resetBusy} onClick={() => {
                  setCodeRequested(false);
                  setResetForm({ email: resetForm.email, code: '', new_password: '' });
                  setResetMsg('');
                  setResetError('');
                }} className="text-[#A82424] hover:underline">Change email or request another code</button>
              </>}
              <button type="submit" disabled={resetBusy} className="w-full rounded-lg bg-[#A82424] p-2 font-semibold text-white disabled:opacity-60">
                {resetBusy ? 'Please wait…' : changeMode ? 'Update password' : codeRequested ? 'Reset password' : 'Email me a code'}
              </button>
            </form>
          </section>
        </div>
      )}
    </main>
  );
};
