import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

export default function Dashboard(){
  const { user, logout } = useAuth();
  const [topics, setTopics] = useState([]);
  const [form, setForm] = useState({title:'', description:''});
  const [editId, setEditId] = useState(null);
  const api = import.meta.env.VITE_API_URL;

  const headers = { Authorization: `Bearer ${user?.token}` };

  const fetchTopics = async () => {
    try {
      const res = await axios.get(api + '/api/topics', { headers });
      setTopics(res.data);
    } catch (err) { console.error(err); }
  };

  useEffect(()=>{ if (user) fetchTopics(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await axios.put(api + '/api/topics/' + editId, form, { headers });
        setEditId(null);
      } else {
        await axios.post(api + '/api/topics', form, { headers });
      }
      setForm({title:'', description:''});
      fetchTopics();
    } catch (err) { console.error(err); }
  };

  const remove = async (id) => {
    if (!confirm('Delete this topic?')) return;
    await axios.delete(api + '/api/topics/' + id, { headers });
    fetchTopics();
  };

  const toggleComplete = async (t) => {
    await axios.put(api + '/api/topics/' + t._id, { status: t.status === 'Pending' ? 'Completed' : 'Pending' }, { headers });
    fetchTopics();
  };

  return (
    <div className="container">
      <header>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div style={{
            width: '60px',
            height: '60px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            borderRadius: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: '15px',
            boxShadow: '0 6px 20px rgba(102, 126, 234, 0.4)',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 17L12 22L22 17" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 12L12 17L22 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="12" cy="12" r="3" fill="white"/>
              <path d="M9 12L11 14L15 10" stroke="#667eea" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <div style={{
              position: 'absolute',
              top: '-10px',
              right: '-10px',
              width: '20px',
              height: '20px',
              background: '#FFD700',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '10px',
              fontWeight: 'bold',
              color: '#333',
              boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
            }}>
              ✓
            </div>
          </div>
          <div>
            <h1 style={{ margin: 0, fontSize: '32px', fontWeight: '700', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Smart Learn</h1>
            <p style={{ margin: 0, fontSize: '14px', opacity: 0.8, color: '#666' }}>Personal Learning Platform</p>
          </div>
        </div>
        <div>
          <span>{user?.name} ({user?.email})</span>
          <button onClick={logout}>Logout</button>
        </div>
      </header>

      <section>
        <form onSubmit={submit}>
          <input name="title" placeholder="Title" value={form.title} onChange={e=>setForm({...form, title:e.target.value})} />
          <input name="description" placeholder="Description" value={form.description} onChange={e=>setForm({...form, description:e.target.value})} />
          <button type="submit">{editId ? 'Update' : 'Add'}</button>
          {editId && <button type="button" onClick={()=>{setEditId(null); setForm({title:'',description:''})}}>Cancel</button>}
        </form>
      </section>

      <section>
        <h2>Your Topics</h2>
        <ul>
          {topics.map((t, index) => (
            <li key={t._id} style={{ animationDelay: `${index * 0.1}s` }}>
              <h3>{t.title} <small>({t.status})</small></h3>
              <p>{t.description}</p>
              <button onClick={()=>{setEditId(t._id); setForm({title:t.title, description:t.description})}}>Edit</button>
              <button onClick={()=>remove(t._id)}>Delete</button>
              <button onClick={()=>toggleComplete(t)}>{t.status==='Pending' ? 'Mark Completed' : 'Mark Pending'}</button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
