import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { signin } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await signin({ email, password });
      navigate('/');
    } catch (err) {
      // handled in context
    } finally { setLoading(false); }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-4 rounded">
      <h2 className="text-xl font-bold mb-2">Login</h2>
      <form onSubmit={submit} className="space-y-2">
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="w-full p-2 border" />
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className="w-full p-2 border" />
        <button className="bg-indigo-600 text-white px-4 py-2 rounded">{loading ? 'Signing in...' : 'Login'}</button>
      </form>
    </div>
  );
}
