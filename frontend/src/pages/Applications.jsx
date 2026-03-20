import React, { useEffect, useState } from 'react';
import api from '../api/api';
import toast from 'react-hot-toast';

const STATUS_OPTIONS = ['saved', 'applied', 'interview', 'rejected', 'offered'];
const STATUS_COLORS  = { saved: '#6366f1', applied: '#3b82f6', interview: '#f59e0b', rejected: '#ef4444', offered: '#10b981' };
const STATUS_ICONS   = { saved: '🔖', applied: '📤', interview: '🎤', rejected: '❌', offered: '🎉' };

const emptyForm = { jobTitle: '', company: '', jobUrl: '', jobDescription: '', status: 'saved', notes: '' };

export default function Applications() {
    const [jobs,      setJobs]      = useState([]);
    const [loading,   setLoading]   = useState(true);
    const [showForm,  setShowForm]  = useState(false);
    const [form,      setForm]      = useState(emptyForm);
    const [editId,    setEditId]    = useState(null);
    const [saving,    setSaving]    = useState(false);
    const [filter,    setFilter]    = useState('all');

    const load = async () => {
        try { const res = await api.get('/jobs'); setJobs(res.data); }
        catch (_) { toast.error('Failed to load'); }
        finally { setLoading(false); }
    };

    useEffect(() => { load(); }, []);

    const save = async (e) => {
        e.preventDefault();
        if (!form.jobTitle || !form.company) return toast.error('Job title and company are required');
        setSaving(true);
        try {
            if (editId) {
                await api.put(`/jobs/${editId}`, form);
                toast.success('Updated!');
            } else {
                await api.post('/jobs', form);
                toast.success('Application added!');
            }
            setForm(emptyForm); setShowForm(false); setEditId(null); load();
        } catch (_) { toast.error('Failed to save'); }
        finally { setSaving(false); }
    };

    const updateStatus = async (id, status) => {
        try { await api.put(`/jobs/${id}`, { status }); load(); }
        catch (_) { toast.error('Failed to update'); }
    };

    const remove = async (id) => {
        if (!confirm('Delete this application?')) return;
        try { await api.delete(`/jobs/${id}`); toast.success('Deleted'); load(); }
        catch (_) { toast.error('Failed to delete'); }
    };

    const openEdit = (job) => {
        setForm({ jobTitle: job.jobTitle, company: job.company, jobUrl: job.jobUrl || '', jobDescription: job.jobDescription || '', status: job.status, notes: job.notes || '' });
        setEditId(job._id); setShowForm(true);
    };

    const filtered = filter === 'all' ? jobs : jobs.filter(j => j.status === filter);
    const counts   = STATUS_OPTIONS.reduce((acc, s) => ({ ...acc, [s]: jobs.filter(j => j.status === s).length }), {});

    if (loading) return <div style={{ textAlign: 'center', padding: 80 }}><div className="spinner spinner-dark"></div></div>;

    return (
        <div className="page">
            <div className="container">
                <div style={styles.header}>
                    <div>
                        <h1 style={styles.title}>📁 Job Applications</h1>
                        <p style={{ color: '#64748b', marginTop: 4 }}>Track every job you've applied to</p>
                    </div>
                    <button onClick={() => { setForm(emptyForm); setEditId(null); setShowForm(true); }} className="btn btn-primary">+ Add Application</button>
                </div>

                {/* Stats */}
                <div style={{ display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap' }}>
                    {STATUS_OPTIONS.map(s => (
                        <div key={s} style={{ ...styles.statPill, background: counts[s] > 0 ? STATUS_COLORS[s] + '15' : '#f8fafc', border: `1px solid ${counts[s] > 0 ? STATUS_COLORS[s] + '40' : '#e2e8f0'}` }}>
                            {STATUS_ICONS[s]} <span style={{ color: STATUS_COLORS[s], fontWeight: 600 }}>{counts[s]}</span> <span style={{ color: '#64748b', fontSize: 12 }}>{s}</span>
                        </div>
                    ))}
                </div>

                {/* Filter */}
                <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
                    {['all', ...STATUS_OPTIONS].map(s => (
                        <button key={s} onClick={() => setFilter(s)} style={{ ...styles.filterBtn, ...(filter === s ? styles.activeFilter : {}) }}>
                            {s === 'all' ? `All (${jobs.length})` : `${STATUS_ICONS[s]} ${s} (${counts[s]})`}
                        </button>
                    ))}
                </div>

                {/* Add/Edit Form */}
                {showForm && (
                    <div className="card mb-3">
                        <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <h3 style={{ fontWeight: 600 }}>{editId ? '✏️ Edit Application' : '➕ Add New Application'}</h3>
                            <button onClick={() => { setShowForm(false); setEditId(null); }} style={styles.closeBtn}>✕</button>
                        </div>
                        <div className="card-body">
                            <form onSubmit={save}>
                                <div className="grid-2">
                                    <div className="form-group"><label className="form-label">Job Title *</label><input className="form-control" placeholder="Software Engineer" value={form.jobTitle} onChange={e => setForm({ ...form, jobTitle: e.target.value })} required /></div>
                                    <div className="form-group"><label className="form-label">Company *</label><input className="form-control" placeholder="Google" value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} required /></div>
                                    <div className="form-group"><label className="form-label">Job URL</label><input className="form-control" placeholder="linkedin.com/jobs/..." value={form.jobUrl} onChange={e => setForm({ ...form, jobUrl: e.target.value })} /></div>
                                    <div className="form-group">
                                        <label className="form-label">Status</label>
                                        <select className="form-control" value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
                                            {STATUS_OPTIONS.map(s => <option key={s} value={s}>{STATUS_ICONS[s]} {s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
                                        </select>
                                    </div>
                                </div>
                                <div className="form-group"><label className="form-label">Notes</label><textarea className="form-control" rows={2} placeholder="Any notes about this application..." value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} /></div>
                                <div style={{ display: 'flex', gap: 10 }}>
                                    <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? <><span className="spinner"></span> Saving...</> : editId ? 'Update' : 'Add Application'}</button>
                                    <button type="button" onClick={() => { setShowForm(false); setEditId(null); }} className="btn btn-secondary">Cancel</button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

                {/* Jobs Table */}
                {filtered.length === 0 ? (
                    <div style={styles.empty}>
                        <div style={{ fontSize: 48, marginBottom: 12 }}>📭</div>
                        <h3 style={{ fontWeight: 600, marginBottom: 8 }}>{filter === 'all' ? 'No applications yet' : `No ${filter} applications`}</h3>
                        <p style={{ color: '#64748b', fontSize: 14 }}>Start tracking your job applications to stay organized</p>
                    </div>
                ) : (
                    <div className="card">
                        <div style={{ overflowX: 'auto' }}>
                            <table style={styles.table}>
                                <thead>
                                    <tr style={styles.thead}>
                                        <th style={styles.th}>Job Title</th>
                                        <th style={styles.th}>Company</th>
                                        <th style={styles.th}>Status</th>
                                        <th style={styles.th}>Date Added</th>
                                        <th style={styles.th}>Notes</th>
                                        <th style={styles.th}>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filtered.map(job => (
                                        <tr key={job._id} style={styles.tr}>
                                            <td style={styles.td}>
                                                <div style={{ fontWeight: 500 }}>{job.jobTitle}</div>
                                                {job.jobUrl && <a href={job.jobUrl} target="_blank" rel="noreferrer" style={{ fontSize: 12, color: '#6366f1' }}>View Job →</a>}
                                            </td>
                                            <td style={styles.td}>{job.company}</td>
                                            <td style={styles.td}>
                                                <select value={job.status} onChange={e => updateStatus(job._id, e.target.value)}
                                                    style={{ ...styles.statusSelect, color: STATUS_COLORS[job.status], borderColor: STATUS_COLORS[job.status] + '50', background: STATUS_COLORS[job.status] + '10' }}>
                                                    {STATUS_OPTIONS.map(s => <option key={s} value={s}>{STATUS_ICONS[s]} {s}</option>)}
                                                </select>
                                            </td>
                                            <td style={styles.td}><span style={{ fontSize: 13, color: '#64748b' }}>{new Date(job.createdAt).toLocaleDateString()}</span></td>
                                            <td style={styles.td}><span style={{ fontSize: 13, color: '#64748b' }}>{job.notes || '—'}</span></td>
                                            <td style={styles.td}>
                                                <div style={{ display: 'flex', gap: 6 }}>
                                                    <button onClick={() => openEdit(job)} className="btn btn-sm btn-secondary">Edit</button>
                                                    <button onClick={() => remove(job._id)} className="btn btn-sm btn-danger">Delete</button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

const styles = {
    header:       { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24, flexWrap: 'wrap', gap: 16 },
    title:        { fontSize: 28, fontWeight: 700, color: '#0f172a' },
    statPill:     { display: 'flex', alignItems: 'center', gap: 6, padding: '6px 14px', borderRadius: 20, fontSize: 13 },
    filterBtn:    { padding: '6px 14px', borderRadius: 20, border: '1px solid #e2e8f0', background: '#fff', cursor: 'pointer', fontSize: 13, color: '#64748b' },
    activeFilter: { background: '#6366f1', color: '#fff', borderColor: '#6366f1' },
    closeBtn:     { background: 'none', border: 'none', cursor: 'pointer', fontSize: 18, color: '#64748b' },
    table:        { width: '100%', borderCollapse: 'collapse', fontSize: 14 },
    thead:        { background: '#f8fafc' },
    th:           { padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#64748b', fontSize: 13, whiteSpace: 'nowrap' },
    tr:           { borderTop: '1px solid #f1f5f9' },
    td:           { padding: '14px 16px', verticalAlign: 'middle' },
    statusSelect: { border: '1px solid', borderRadius: 20, padding: '4px 10px', fontSize: 12, fontWeight: 500, cursor: 'pointer', outline: 'none' },
    empty:        { background: '#fff', borderRadius: 12, border: '1px solid #e2e8f0', padding: 64, textAlign: 'center' },
};
