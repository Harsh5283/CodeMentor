import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/Authcontext.jsx';
import { setAuthToken } from '../../services/api';

export default function Signup() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5001/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      if (res.ok) {
        // save token for API client and auth context
        setAuthToken(data.token);
        login({ name: data.name, email: data.email }, data.token);
        navigate('/');
      } else {
        alert(data.message || 'Signup failed');
      }
    } catch (err) {
      console.error(err);
      alert('Server error');
    }
  };

  return (
    <form onSubmit={handleSignup} className="max-w-md mx-auto p-4 flex flex-col gap-2">
      <input type="text" placeholder="Name" value={name} onChange={e=>setName(e.target.value)} required className="p-2 border rounded"/>
      <input type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required className="p-2 border rounded"/>
      <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} required className="p-2 border rounded"/>
      <button type="submit" className="bg-blue-500 text-white p-2 rounded">Signup</button>
    </form>
  );
}
