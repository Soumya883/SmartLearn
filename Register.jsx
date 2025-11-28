import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register(){
  const [form, setForm] = useState({name:'', email:'', password:''});
  const [msg, setMsg] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handle = e => setForm({...form, [e.target.name]: e.target.value});
  const submit = async (e) => {
    e.preventDefault();
    try{
      const res = await axios.post(import.meta.env.VITE_API_URL + '/api/auth/register', form);
      login(res.data);
      navigate('/dashboard');
    }catch(err){
      setMsg(err.response?.data?.message || 'Error');
    }
  };

  return (
    <div className="container">
      <h2>Register</h2>
      {msg && <p>{msg}</p>}
      <form onSubmit={submit}>
        <input name="name" placeholder="Name" value={form.name} onChange={handle} />
        <input name="email" placeholder="Email" value={form.email} onChange={handle} />
        <input name="password" placeholder="Password" type="password" value={form.password} onChange={handle} />
        <button type="submit">Register</button>
      </form>
      <p>Already have account? <Link to="/login">Login</Link></p>
    </div>
  );
}
