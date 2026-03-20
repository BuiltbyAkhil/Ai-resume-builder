import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/api';

export default function Dashboard() {
    const { user }            = useAuth();
    const [resume, setResume] = useState(null);
    const [jobs,   setJobs]   = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([api.get('/resume'), api.get('/jobs')])
            .then(([r, j]) => { setResume(r.data); setJobs(j.data); })
            .catch(() => {})
            .finally(() => setLoading(false));
    }, []);

    const statusColors = {
        saved:     '#7c6ff7',
        applied:   '#3b82f6',
        interview: '#fbbf24',
        rejected:  '#f43f5e',
        offered:   '#06d6a0',
    };

    if (loading) return (
        <div style={{display:'flex',alignItems:'center',justifyContent:'center',height:'60vh'}}>
            <div className="spinner spinner-dark" style={{width:32,height:32}} />
        </div>
    );

    const stats = [
        { label: 'ATS Score',    value: resume ? `${resume.atsScore}/100` : '—', icon: '◎', color: '#7c6ff7', sub: 'Resume quality' },
        { label: 'Applications', value: jobs.length,                              icon: '⊞', color: '#3b82f6', sub: 'Total tracked' },
        { label: 'Interviews',   value: jobs.filter(j=>j.status==='interview').length, icon: '✦', color: '#fbbf24', sub: 'Scheduled' },
        { label: 'Offers',       value: jobs.filter(j=>j.status==='offered').length,   icon: '◈', color: '#06d6a0', sub: 'Received' },
    ];

    const quickLinks = [
        { to: '/build-resume', icon: '✏️', label: 'Edit Resume',     color: '#7c6ff7' },
        { to: '/job-matcher',  icon: '🎯', label: 'Match a Job',     color: '#06d6a0' },
        { to: '/applications', icon: '➕', label: 'Log Application', color: '#f97316' },
        { to: '/cover-letter', icon: '📝', label: 'Cover Letter',    color: '#ec4899' },
    ];

    return (
        <div className="page">
            <div className="container">

                {/* Welcome bar */}
                <div style={styles.welcome}>
                    <div>
                        <p style={styles.welcomeSub}>Good to see you back</p>
                        <h1 style={styles.welcomeTitle}>{user?.name?.split(' ')[0]} 👋</h1>
                    </div>
                    <Link to="/build-resume" className="btn btn-primary">✏️ Edit Resume</Link>
                </div>

                {/* Stats row */}
                <div className="grid-3" style={{gridTemplateColumns:'repeat(4,1fr)', gap:16, marginBottom:24}}>
                    {stats.map(s => (
                        <div key={s.label} style={styles.statCard}>
                            <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:16}}>
                                <div style={{...styles.statIconBox, background: s.color+'18', border:`1px solid ${s.color}25`}}>
                                    <span style={{color: s.color, fontSize:16}}>{s.icon}</span>
                                </div>
                                <span style={{fontSize:11, color:'#475569', fontWeight:500}}>{s.sub}</span>
                            </div>
                            <div style={{...styles.statValue, color: s.color}}>{s.value}</div>
                            <div style={styles.statLabel}>{s.label}</div>
                        </div>
                    ))}
                </div>

                <div className="grid-2" style={{gap:20, marginBottom:20}}>
                    {/* Resume card */}
                    <div style={styles.panel}>
                        <div style={styles.panelHeader}>
                            <span style={styles.panelTitle}>📄 Your Resume</span>
                            <Link to="/build-resume" className="btn btn-sm btn-outline">Edit</Link>
                        </div>
                        {resume ? (
                            <div>
                                {[
                                    ['Name',       resume.personalInfo?.fullName || '—'],
                                    ['Skills',     `${resume.skills?.length || 0} skills added`],
                                    ['Experience', `${resume.experience?.length || 0} entries`],
                                    ['ATS Score',  `${resume.atsScore}/100`],
                                    ['AI Improved', resume.aiImproved ? 'Yes ✓' : 'Not yet'],
                                ].map(([k,v]) => (
                                    <div key={k} style={styles.row}>
                                        <span style={styles.rowKey}>{k}</span>
                                        <span style={{fontSize:13, color: k==='ATS Score' ? (resume.atsScore>=70?'#06d6a0':resume.atsScore>=50?'#fbbf24':'#f43f5e') : '#f1f5f9', fontWeight: k==='ATS Score'?600:400}}>{v}</span>
                                    </div>
                                ))}
                                <div style={{display:'flex', gap:8, marginTop:18}}>
                                    <Link to="/job-matcher"  className="btn btn-sm btn-primary">🎯 Match Jobs</Link>
                                    <Link to="/cover-letter" className="btn btn-sm btn-secondary">📝 Cover Letter</Link>
                                </div>
                            </div>
                        ) : (
                            <div style={{textAlign:'center', padding:'32px 0'}}>
                                <p style={{color:'#475569', marginBottom:16, fontSize:14}}>No resume yet — let's build one!</p>
                                <Link to="/build-resume" className="btn btn-primary">Build Resume →</Link>
                            </div>
                        )}
                    </div>

                    {/* Recent applications */}
                    <div style={styles.panel}>
                        <div style={styles.panelHeader}>
                            <span style={styles.panelTitle}>📁 Recent Applications</span>
                            <Link to="/applications" className="btn btn-sm btn-outline">View All</Link>
                        </div>
                        {jobs.length > 0 ? jobs.slice(0,5).map(job => (
                            <div key={job._id} style={styles.jobRow}>
                                <div style={styles.jobIcon}>{job.company?.[0] || '?'}</div>
                                <div style={{flex:1, minWidth:0}}>
                                    <div style={{fontSize:13.5, fontWeight:500, color:'#f1f5f9', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap'}}>{job.jobTitle}</div>
                                    <div style={{fontSize:12, color:'#94a3b8'}}>{job.company}</div>
                                </div>
                                <span style={{...styles.statusPill, background: (statusColors[job.status]||'#475569')+'18', color: statusColors[job.status]||'#94a3b8', border:`1px solid ${statusColors[job.status]||'#475569'}25`}}>
                                    {job.status}
                                </span>
                            </div>
                        )) : (
                            <div style={{textAlign:'center', padding:'32px 0'}}>
                                <p style={{color:'#475569', marginBottom:16, fontSize:14}}>No applications tracked yet</p>
                                <Link to="/applications" className="btn btn-primary">Add Application →</Link>
                            </div>
                        )}
                    </div>
                </div>

                {/* Quick actions */}
                <div style={styles.quickPanel}>
                    <p style={{fontSize:11, fontWeight:700, letterSpacing:'0.1em', color:'#475569', marginBottom:16}}>QUICK ACTIONS</p>
                    <div style={{display:'flex', gap:12, flexWrap:'wrap'}}>
                        {quickLinks.map(q => (
                            <Link key={q.to} to={q.to} style={{...styles.quickBtn, border:`1px solid ${q.color}20`, background:`${q.color}08`}}>
                                <span>{q.icon}</span>
                                <span style={{fontSize:13.5, fontWeight:500, color:'#f1f5f9'}}>{q.label}</span>
                            </Link>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
}

const styles = {
    welcome:      { display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:32, flexWrap:'wrap', gap:16 },
    welcomeSub:   { fontSize:13, color:'#475569', marginBottom:4 },
    welcomeTitle: { fontSize:32, fontWeight:800, color:'#f1f5f9', fontFamily:'Syne, sans-serif', letterSpacing:'-0.02em' },
    statCard:     { background:'rgba(255,255,255,0.03)', border:'1px solid rgba(255,255,255,0.07)', borderRadius:14, padding:20 },
    statIconBox:  { width:38, height:38, borderRadius:10, display:'flex', alignItems:'center', justifyContent:'center' },
    statValue:    { fontSize:30, fontWeight:800, fontFamily:'Syne, sans-serif', marginBottom:4 },
    statLabel:    { fontSize:12.5, color:'#94a3b8', fontWeight:500 },
    panel:        { background:'rgba(255,255,255,0.03)', border:'1px solid rgba(255,255,255,0.07)', borderRadius:14, padding:22 },
    panelHeader:  { display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:20, paddingBottom:16, borderBottom:'1px solid rgba(255,255,255,0.06)' },
    panelTitle:   { fontSize:15, fontWeight:700, color:'#f1f5f9', fontFamily:'Syne, sans-serif' },
    row:          { display:'flex', justifyContent:'space-between', padding:'9px 0', borderBottom:'1px solid rgba(255,255,255,0.04)', fontSize:13 },
    rowKey:       { color:'#94a3b8' },
    jobRow:       { display:'flex', alignItems:'center', gap:12, padding:'10px 0', borderBottom:'1px solid rgba(255,255,255,0.04)' },
    jobIcon:      { width:34, height:34, borderRadius:9, background:'rgba(255,255,255,0.07)', border:'1px solid rgba(255,255,255,0.1)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:13, fontWeight:700, color:'#94a3b8', flexShrink:0 },
    statusPill:   { padding:'3px 10px', borderRadius:20, fontSize:11.5, fontWeight:600, textTransform:'capitalize', flexShrink:0 },
    quickPanel:   { background:'rgba(255,255,255,0.02)', border:'1px solid rgba(255,255,255,0.06)', borderRadius:14, padding:22 },
    quickBtn:     { display:'inline-flex', alignItems:'center', gap:8, padding:'10px 18px', borderRadius:10, textDecoration:'none', transition:'all 0.2s' },
};
