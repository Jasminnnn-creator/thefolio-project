import { useState, useEffect } from 'react';
import API from '../api/axios';

const AdminPage = () => {
  const [users, setUsers] = useState([]); 
  const [posts, setPosts] = useState([]);
  const [messages, setMessages] = useState([]);
  const [tab, setTab] = useState('users');
  
  useEffect(() => {
    API.get('/admin/users').then(r => setUsers(r.data));
    API.get('/admin/posts').then(r => setPosts(r.data));
    API.get('/admin/messages').then(r => setMessages(r.data));
  }, []);
  
  useEffect(() => {
  API.get('/admin/users').then(r => setUsers(r.data));
  API.get('/admin/posts').then(r => setPosts(r.data));
  API.get('/admin/messages').then(r => setMessages(r.data));
}, []);

  const toggleStatus = async (id) => {
    const { data } = await API.put(`/admin/users/${id}/status`);
    setUsers(users.map(u => u._id === id ? data.user : u));
  };

  const removePost = async (id) => {
    await API.put(`/admin/posts/${id}/remove`);
    setPosts(posts.map(p => p._id === id ? { ...p, status: 'removed' } : p));
  };

  return (
    <div className='admin-page'>
      <h2>Admin Dashboard</h2>
      <div className='admin-tabs'>
        <button onClick={() => setTab('users')} className={tab === 'users' ? 'active' : ''}>Members</button>
        <button onClick={() => setTab('posts')} className={tab === 'posts' ? 'active' : ''}>Posts</button>
        <button onClick={() => setTab('messages')} className={tab === 'messages' ? 'active' : ''}> Messages
        </button>
      </div>
      {tab === 'users' && <table className='admin-table'>

<thead><tr><th>Name</th><th>Email</th><th>Status</th><th>Action</th></tr></thead>
      <tbody>{users.map(u => (<tr key={u._id}>
        <td>{u.name}</td><td>{u.email}</td>
        <td><span className={`status-badge ${u.status}`}>{u.status}</span></td>
        <td><button onClick={() => toggleStatus(u._id)}>{u.status === 'active' ?
          'Deactivate' : 'Activate'}</button></td>
      </tr>))}</tbody></table>}
    {tab === 'posts' && <table className='admin-table'>

<thead><tr><th>Title</th><th>Author</th><th>Status</th><th>Action</th></tr></thead>
      <tbody>{posts.map(p => (<tr key={p._id}>
        <td>{p.title}</td><td>{p.author?.name}</td><td>{p.status}</td>
        <td>{p.status === 'published' && <button onClick={() => removePost(p._id)}>Remove</button>}</td>
        </tr>))}</tbody></table>}
    
      {tab === 'messages' && 
        <table className='admin-table'>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Message</th>
              <th>Date</th>
            </tr>
          </thead>
          
          <tbody>
            {messages.map(m => (
              <tr key={m._id}>
                <td>{m.name}</td>
                <td>{m.email}</td>
                <td>{m.message}</td>
                <td>{new Date(m.createdAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
    }
    </div>
  );
};

export default AdminPage;