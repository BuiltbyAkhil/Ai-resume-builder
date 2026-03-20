import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
    const [form, setForm] = useState({ name:'', email:'', password:'' });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const { register } = useAuth();
    const navigate  = useNavigate();

    const submit = async (e) => {
        e.preventDefault();
        setLoading(true); setError('');
        try {
            await register(form.name, form.email, form.password);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
        } finally { setLoading(false); }
    };

    return (
        <div style={styles.page}>
            <div style={styles.glow} />
            <div style={styles.card}>
                <div style={styles.logoRow}>
                    <div style={styles.logoIcon}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="#7c6ff7" strokeWidth="2" strokeLinecap="round"/>
                            <line x1="16" y1="13" x2="8" y2="13" stroke="#06d6a0" strokeWidth="2" strokeLinecap="round"/>
                        </svg>
                    </div>
                    <span style={styles.logoText}>Resume<span style={{color:'#7c6ff7'}}>AI</span></span>
                </div>
                <h1 style={styles.title}>Create your account</h1>
                <p style={styles.sub}>Start building your AI-powered resume today — free</p>

                {error && <div style={styles.error}>{error}</div>}

                <form onSubmit={submit}>
                    <div className="form-group">
                        <label className="form-label">Full Name</label>
                        <input className="form-control" placeholder="Akhil Kumar"
                            value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Email</label>
                        <input className="form-control" type="email" placeholder="you@example.com"
                            value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Password</label>
                        <input className="form-control" type="password" placeholder="Min. 6 characters"
                            value={form.password} onChange={e=>setForm({...form,password:e.target.value})} required />
                    </div>
                    <button type="submit" className="btn btn-primary btn-block" disabled={loading} style={{marginTop:8}}>
                        {loading ? <><span className="spinner"/>Creating account...</> : 'Create Account →'}
                    </button>
                </form>
                <p style={styles.footer}>
                    Already have an account? <Link to="/login" style={styles.link}>Sign in</Link>
                </p>
            </div>
        </div>
    );
}

const styles = {
    page:     { minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', padding:24, position:'relative' },
    glow:     { position:'fixed', top:'30%', left:'50%', transform:'translateX(-50%)', width:600, height:400, borderRadius:'50%', background:'radial-gradient(ellipse, rgba(124,111,247,0.12) 0%, transparent 70%)', pointerEvents:'none' },
    card:     { width:'100%', maxWidth:420, background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.09)', borderRadius:20, padding:36, backdropFilter:'blur(20px)', boxShadow:'0 24px 60px rgba(0,0,0,0.4)' },
    logoRow:  { display:'flex', alignItems:'center', gap:10, marginBottom:28 },
    logoIcon: { width:40, height:40, background:'rgba(124,111,247,0.12)', border:'1px solid rgba(124,111,247,0.25)', borderRadius:11, display:'flex', alignItems:'center', justifyContent:'center' },
    logoText: { fontSize:18, fontWeight:800, color:'#f1f5f9', fontFamily:'Syne, sans-serif' },
    title:    { fontSize:26, fontWeight:800, color:'#f1f5f9', marginBottom:8, fontFamily:'Syne, sans-serif' },
    sub:      { fontSize:14, color:'#94a3b8', marginBottom:28 },
    error:    { background:'rgba(244,63,94,0.1)', border:'1px solid rgba(244,63,94,0.2)', color:'#f43f5e', padding:'10px 14px', borderRadius:8, marginBottom:20, fontSize:13.5 },
    footer:   { textAlign:'center', marginTop:24, fontSize:13.5, color:'#94a3b8' },
    link:     { color:'#7c6ff7', textDecoration:'none', fontWeight:500 },
};
