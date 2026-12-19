import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import { Bug, Plus, Search, Trash2, Pencil, X, LayoutDashboard, RefreshCw } from 'lucide-react';

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api', timeout: 10000 });
const blank = { title: '', description: '', priority: 'Medium', status: 'Open' };
const getError = (e) => e.response?.data?.message || 'Request failed. Check that the backend is running.';

export default function App() {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(blank);

  async function load() {
    setLoading(true); setError('');
    try { const { data } = await api.get('/issues'); setIssues(data); }
    catch (e) { setError(getError(e)); }
    finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);
  const visible = useMemo(() => issues.filter(i => (filter === 'All' || i.status === filter) && `${i.title} ${i.description}`.toLowerCase().includes(search.toLowerCase())), [issues, filter, search]);
  const counts = { Total: issues.length, Open: issues.filter(i => i.status === 'Open').length, 'In Progress': issues.filter(i => i.status === 'In Progress').length, Resolved: issues.filter(i => i.status === 'Resolved').length };
  function openCreate() { setEditing(null); setForm({ ...blank }); setModal(true); setError(''); }
  function openEdit(i) { setEditing(i._id); setForm({ title: i.title, description: i.description || '', priority: i.priority, status: i.status }); setModal(true); setError(''); }
  async function save(e) {
    e.preventDefault();
    if (!form.title.trim()) return setError('Please enter a title.');
    setBusy(true); setError('');
    try {
      if (editing) await api.put(`/issues/${editing}`, form);
      else await api.post('/issues', form);
      setModal(false); await load();
    } catch (e) { setError(getError(e)); }
    finally { setBusy(false); }
  }
  async function remove(i) {
    if (!window.confirm(`Delete "${i.title}"? This cannot be undone.`)) return;
    setError('');
    try { await api.delete(`/issues/${i._id}`); await load(); }
    catch (e) { setError(getError(e)); }
  }
  return <div className="shell">
    <aside className="sidebar"><div className="brand"><span className="brandicon"><Bug size={23}/></span><span>Issue<span className="brandaccent">Flow</span></span></div><div className="navactive"><LayoutDashboard size={18}/> Dashboard</div><div className="sidebottom">Developer workspace<br/><small>MERN stack project</small></div></aside>
    <main className="main"><header className="topbar"><div><div className="eyebrow">WORKSPACE / OVERVIEW</div><h1>Issue Dashboard</h1><p>Track, prioritize and resolve issues in one place.</p></div><button className="primary" onClick={openCreate}><Plus size={18}/> New Issue</button></header>
    <section className="stats">{Object.entries(counts).map(([name, count]) => <div className="stat" key={name}><span>{name} Issues</span><strong>{count}</strong><div className="statline"/></div>)}</section>
    <section className="panel"><div className="panelheader"><div><h2>All Issues</h2><p>Manage and monitor your team's work</p></div><button className="iconbutton" title="Refresh" onClick={load}><RefreshCw size={18}/></button></div>
    <div className="toolbar"><div className="search"><Search size={18}/><input aria-label="Search issues" placeholder="Search issues..." value={search} onChange={e => setSearch(e.target.value)}/></div><select aria-label="Filter by status" value={filter} onChange={e => setFilter(e.target.value)}>{['All', 'Open', 'In Progress', 'Resolved'].map(s=><option key={s}>{s}</option>)}</select></div>
    {error && !modal && <div role="alert" className="error">{error}</div>}
    {loading ? <div className="empty">Loading issues...</div> : visible.length === 0 ? <div className="empty"><Bug size={30}/><h3>No issues found</h3><p>Create your first issue or change the filters.</p></div> : <div className="tablewrap"><table><thead><tr><th>ISSUE</th><th>PRIORITY</th><th>STATUS</th><th>CREATED</th><th>ACTIONS</th></tr></thead><tbody>{visible.map(i=><tr key={i._id}><td><strong>{i.title}</strong><div className="desc">{i.description || 'No description'}</div></td><td><span className={`pill ${i.priority.toLowerCase()}`}>{i.priority}</span></td><td><span className={`pill ${i.status.toLowerCase().replace(' ','-')}`}>{i.status}</span></td><td className="date">{new Date(i.createdAt).toLocaleDateString()}</td><td><div className="actions"><button aria-label={`Edit ${i.title}`} title="Edit" onClick={()=>openEdit(i)}><Pencil size={17}/></button><button aria-label={`Delete ${i.title}`} title="Delete" onClick={()=>remove(i)}><Trash2 size={17}/></button></div></td></tr>)}</tbody></table></div>}</section>
    <footer>IssueFlow • Built with MongoDB, Express, React and Node.js</footer></main>
    {modal && <div className="overlay" onMouseDown={e=>{if(e.target===e.currentTarget&&!busy)setModal(false)}}><div className="dialog" role="dialog" aria-modal="true" aria-label={editing?'Edit issue':'Create issue'}><div className="dialoghead"><div><h2>{editing?'Edit Issue':'Create New Issue'}</h2><p>Fill in the issue details below.</p></div><button className="iconbutton" aria-label="Close" onClick={()=>setModal(false)} disabled={busy}><X size={20}/></button></div><form onSubmit={save}><label>Issue title<input maxLength="100" required value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="e.g. Fix login page error"/></label><label>Description<textarea maxLength="1000" rows="4" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} placeholder="Describe the issue..."/></label><div className="formrow"><label>Priority<select value={form.priority} onChange={e=>setForm({...form,priority:e.target.value})}>{['Low','Medium','High'].map(v=><option key={v}>{v}</option>)}</select></label><label>Status<select value={form.status} onChange={e=>setForm({...form,status:e.target.value})}>{['Open','In Progress','Resolved'].map(v=><option key={v}>{v}</option>)}</select></label></div>{error && <div role="alert" className="error">{error}</div>}<div className="dialogactions"><button type="button" className="secondary" onClick={()=>setModal(false)} disabled={busy}>Cancel</button><button type="submit" className="primary" disabled={busy}>{busy?'Saving...':editing?'Save Changes':'Create Issue'}</button></div></form></div></div>}
  </div>;
}
