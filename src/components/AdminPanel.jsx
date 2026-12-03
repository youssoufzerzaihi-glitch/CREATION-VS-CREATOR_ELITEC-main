import React, { useCallback, useMemo, useState } from 'react';
import { supabase } from '../services/supabase.js';

function formatValue(value) {
  if (value === null || value === undefined) return '';
  if (typeof value === 'object') return JSON.stringify(value);
  return String(value);
}

function csvEscape(value) {
  const text = formatValue(value);
  return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

const CSV_COLUMNS = [
  'id', 'created_at', 'registration_type',
  'full_name', 'email', 'phone', 'institution', 'field_of_study', 'year_of_study',
  'category', 'team_name', 'team_leader', 'members'
];

// ---- readable rendering of people ----
const emptyPerson = () => ({ fullName: '', email: '', phone: '' });
const personText = (p) => [p?.fullName, p?.email, p?.phone].filter(Boolean).join(' · ');

function Person({ person }) {
  const text = personText(person);
  return text ? <span>{text}</span> : <span className="admin-muted"> </span>;
}

function Members({ members }) {
  const list = Array.isArray(members) ? members : [];
  const named = list.filter((m) => personText(m));
  if (list.length === 0) return <span className="admin-muted">no members</span>;
  return <div>
    <div className="admin-team-size">Team size: {list.length + 1} (4–5 total)</div>
    {named.length > 0 && <ul className="admin-member-list">
      {named.map((m, i) => <li key={i}>{personText(m)}</li>)}
    </ul>}
  </div>;
}

// ---- edit form ----
function PersonFields({ label, person, onChange }) {
  const set = (key, value) => onChange({ ...person, [key]: value });
  return <fieldset className="admin-edit-person">
    <legend>{label}</legend>
    <input placeholder="Full name" value={person.fullName ?? ''} onChange={(e) => set('fullName', e.target.value)}/>
    <input placeholder="Email" type="email" value={person.email ?? ''} onChange={(e) => set('email', e.target.value)}/>
    <input placeholder="Phone" value={person.phone ?? ''} onChange={(e) => set('phone', e.target.value)}/>
  </fieldset>;
}

function EditForm({ draft, setDraft, onSave, onCancel, saving }) {
  const isTeam = draft.registration_type === 'team';
  const field = (label, key, props = {}) => <label className="admin-edit-field">{label}
    <input value={draft[key] ?? ''} onChange={(e) => setDraft({ ...draft, [key]: e.target.value })} {...props}/></label>;

  const setLeader = (leader) => setDraft({ ...draft, team_leader: leader });
  const setMember = (index, member) => setDraft({ ...draft, members: draft.members.map((m, i) => i === index ? member : m) });
  const addMember = () => setDraft({ ...draft, members: [...(draft.members || []), emptyPerson()] });
  const removeMember = (index) => setDraft({ ...draft, members: draft.members.filter((_, i) => i !== index) });

  return <div className="admin-edit">
    <div className="admin-edit-grid">
      <label className="admin-edit-field">Category<select value={draft.category || ''} onChange={(e) => setDraft({ ...draft, category: e.target.value })}><option value=""></option>{['Improvement', 'Problem Solving', 'Well-being'].map((c) => <option key={c} value={c}>{c}</option>)}</select></label>
      {field('Full name', 'full_name')}
      {field('Email', 'email', { type: 'email' })}
      {field('Phone', 'phone')}
      {field('Institution', 'institution')}
      {!isTeam && field('Field of study', 'field_of_study')}
      {!isTeam && field('Year of study', 'year_of_study')}
      {isTeam && field('Team name', 'team_name')}
    </div>

    {isTeam && <>
      <PersonFields label="Team leader" person={draft.team_leader || emptyPerson()} onChange={setLeader}/>
      <div className="admin-edit-members">
        <strong>Team members (other than leader)</strong>
        {(draft.members || []).map((m, i) => <div className="admin-edit-member" key={i}>
          <PersonFields label={`Member ${i + 2}`} person={m} onChange={(p) => setMember(i, p)}/>
          <button type="button" onClick={() => removeMember(i)}>Remove</button>
        </div>)}
        <button type="button" onClick={addMember}>+ Add member</button>
      </div>
    </>}

    <div className="admin-edit-actions">
      <button type="button" onClick={onSave} disabled={saving}>{saving ? 'Saving…' : 'Save'}</button>
      <button type="button" onClick={onCancel} disabled={saving}>Cancel</button>
    </div>
  </div>;
}

export default function AdminPanel() {
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [authError, setAuthError] = useState('');

  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  const [editingId, setEditingId] = useState(null);
  const [draft, setDraft] = useState(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async (pwd) => {
    setLoading(true);
    setError('');
    const { data, error } = await supabase.rpc('admin_list_registrations', { admin_password: pwd });
    if (error) {
      setError(error.message);
      setLoading(false);
      return false;
    }
    setRows(data ?? []);
    setLoading(false);
    return true;
  }, []);

  const signIn = async (event) => {
    event.preventDefault();
    setAuthError('');
    const ok = await load(password);
    if (ok) { setAdminPassword(password); setAuthed(true); }
    else { setAuthError('Wrong password.'); setAuthed(false); }
  };

  const refresh = async () => { await load(adminPassword); };
  const signOut = () => { setAuthed(false); setAdminPassword(''); setPassword(''); setRows([]); setEditingId(null); };

  const startEdit = (row) => {
    setEditingId(row.id);
    setDraft({
      ...row,
      team_leader: { ...emptyPerson(), ...(row.team_leader || {}) },
      members: (Array.isArray(row.members) ? row.members : []).map((m) => ({ ...emptyPerson(), ...m }))
    });
  };

  const cancelEdit = () => { setEditingId(null); setDraft(null); };

  const deleteRow = async (row) => {
    if (!window.confirm('Delete this registration? This cannot be undone.')) return;
    setError('');
    const { error } = await supabase.rpc('admin_delete_registration', { admin_password: adminPassword, registration_id: row.id });
    if (error) setError(error.message);
    else await load(adminPassword);
  };

  const saveEdit = async () => {
    if (!draft) return;
    setSaving(true);
    setError('');
    const patch = {
      registration_type: draft.registration_type,
      category: draft.category ?? '',
      full_name: draft.full_name ?? '',
      email: draft.email ?? '',
      phone: draft.phone ?? '',
      institution: draft.institution ?? '',
      field_of_study: draft.field_of_study ?? '',
      year_of_study: draft.year_of_study ?? '',
      team_name: draft.team_name ?? '',
      team_leader: draft.team_leader ?? {},
      members: Array.isArray(draft.members) ? draft.members : []
    };
    const { error } = await supabase.rpc('admin_update_registration', {
      admin_password: adminPassword,
      registration_id: draft.id,
      patch
    });
    if (error) setError(error.message);
    else { await load(adminPassword); cancelEdit(); }
    setSaving(false);
  };

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return rows;
    return rows.filter((row) => [
      row.full_name, row.email, row.phone, row.institution,
      row.team_name, row.registration_type, personText(row.team_leader), formatValue(row.members)
    ].some((value) => (value ?? '').toLowerCase().includes(query)));
  }, [rows, search]);

  const stats = useMemo(() => ({
    total: rows.length,
    individual: rows.filter((row) => row.registration_type === 'individual').length,
    team: rows.filter((row) => row.registration_type === 'team').length
  }), [rows]);

  const exportCsv = () => {
    const lines = [CSV_COLUMNS.join(','), ...filtered.map((row) => CSV_COLUMNS.map((col) => csvEscape(row[col])).join(','))];
    const blob = new Blob([lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `registrations-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  if (!authed) {
    return <main className="admin-panel">
      <h1>Admin</h1>
      <p>Enter the admin password to view and edit registrations.</p>
      <form className="admin-login" onSubmit={signIn}>
        <label>Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" required autoFocus/></label>
        {authError && <p role="alert" className="admin-error">{authError}</p>}
        <button type="submit">Log in</button>
      </form>
      <p><a href="/">← Back to site</a></p>
    </main>;
  }

  return <main className="admin-panel">
    <header className="admin-header">
      <div><h1>Registrations</h1></div>
      <div className="admin-actions">
        <button type="button" onClick={refresh} disabled={loading}>{loading ? 'Refreshing…' : 'Refresh'}</button>
        <button type="button" onClick={exportCsv} disabled={filtered.length === 0}>Export CSV</button>
        <button type="button" onClick={signOut}>Log out</button>
      </div>
    </header>

    <section className="admin-stats" aria-label="Totals">
      <div><strong>{stats.total}</strong><span>Total</span></div>
      <div><strong>{stats.individual}</strong><span>Individual</span></div>
      <div><strong>{stats.team}</strong><span>Team</span></div>
    </section>

    <input className="admin-search" type="search" placeholder="Search name, email, team, institution…" value={search} onChange={(e) => setSearch(e.target.value)} aria-label="Search registrations"/>

    {error && <p role="alert" className="admin-error">{error}</p>}
    {loading && <p>Loading…</p>}
    {!loading && filtered.length === 0 && <p>No registrations{search ? ' match your search' : ' yet'}.</p>}

    {filtered.length > 0 && <div className="admin-table-wrap">
      <table className="admin-table">
        <thead>
          <tr>
            <th>Date</th><th>Type</th><th>Category</th><th>Name</th><th>Email</th><th>Phone</th><th>Institution</th><th>Team</th><th>Leader</th><th>Members</th><th>Field / Year</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((row) => editingId === row.id
            ? <tr key={row.id} className="admin-editing"><td colSpan={11}>
                <EditForm draft={draft} setDraft={setDraft} onSave={saveEdit} onCancel={cancelEdit} saving={saving}/>
              </td></tr>
            : <tr key={row.id}>
                <td>{row.created_at ? new Date(row.created_at).toLocaleString() : ''}</td>
                <td>{row.category || ''}</td>
                <td><span className={`admin-type admin-type-${row.registration_type}`}>{row.registration_type}</span></td>
                <td>{row.full_name}</td>
                <td>{row.email}</td>
                <td>{row.phone}</td>
                <td>{row.institution}</td>
                <td>{row.team_name}</td>
                <td>{row.registration_type === 'team' ? <Person person={row.team_leader}/> : <span className="admin-muted"> </span>}</td>
                <td><Members members={row.members}/></td>
                <td>{[row.field_of_study, row.year_of_study].filter(Boolean).join(' / ')}</td>
                <td><button type="button" className="admin-edit-button" onClick={() => startEdit(row)}>Edit</button> <button type="button" className="admin-edit-button admin-delete-button" onClick={() => deleteRow(row)}>Delete</button></td>
              </tr>)}
        </tbody>
      </table>
    </div>}

    <p><a href="/">← Back to site</a></p>
  </main>;
}
