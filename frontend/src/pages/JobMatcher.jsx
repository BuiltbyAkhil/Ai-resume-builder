import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/api';
import toast from 'react-hot-toast';

export default function JobMatcher() {
    const [jobDesc,  setJobDesc]  = useState('');
    const [result,   setResult]   = useState(null);
    const [loading,  setLoading]  = useState(false);

    const match = async () => {
        if (!jobDesc.trim()) return toast.error('Paste a job description first');
        setLoading(true);
        try {
            const res = await api.post('/resume/match', { jobDescription: jobDesc });
            setResult(res.data);
        } catch (err) {
            toast.error(err.response?.data?.message || 'Save your resume first');
        } finally { setLoading(false); }
    };

    const scoreColor = (s) => s >= 70 ? '#10b981' : s >= 50 ? '#f59e0b' : '#ef4444';

    return (
        <div className="page">
            <div className="container">
                <div style={styles.header}>
                    <div>
                        <h1 style={styles.title}>🎯 Job Matcher</h1>
                        <p style={{ color: '#64748b', marginTop: 4 }}>Paste a job description to see how well your resume matches</p>
                    </div>
                    <Link to="/build-resume" className="btn btn-secondary">✏️ Edit Resume First</Link>
                </div>

                <div className="grid-2" style={{ alignItems: 'flex-start' }}>
                    {/* Input */}
                    <div className="card">
                        <div className="card-header"><h3 style={{ fontWeight: 600 }}>📋 Job Description</h3></div>
                        <div className="card-body">
                            <p style={{ fontSize: 13, color: '#64748b', marginBottom: 12 }}>Copy and paste the full job description from LinkedIn, Naukri, or any job board.</p>
                            <textarea className="form-control" rows={14} placeholder="Paste the job description here...&#10;&#10;e.g. We are looking for a Software Engineer with 2+ years experience in React.js, Node.js..." value={jobDesc} onChange={e => setJobDesc(e.target.value)} />
                            <button onClick={match} className="btn btn-primary btn-block" style={{ marginTop: 16 }} disabled={loading}>
                                {loading ? <><span className="spinner"></span> Analyzing...</> : '🎯 Match My Resume'}
                            </button>
                        </div>
                    </div>

                    {/* Results */}
                    <div>
                        {result ? (
                            <div>
                                {/* Score */}
                                <div className="card mb-2">
                                    <div className="card-body" style={{ textAlign: 'center' }}>
                                        <div style={{ fontSize: 14, color: '#64748b', marginBottom: 8 }}>Match Score</div>
                                        <div style={{ fontSize: 64, fontWeight: 800, color: scoreColor(result.matchScore), lineHeight: 1 }}>{result.matchScore}%</div>
                                        <div style={{ height: 8, background: '#f1f5f9', borderRadius: 4, margin: '16px 0', overflow: 'hidden' }}>
                                            <div style={{ height: '100%', width: `${result.matchScore}%`, background: scoreColor(result.matchScore), borderRadius: 4, transition: 'width 0.8s ease' }}></div>
                                        </div>
                                        <p style={{ color: '#64748b', fontSize: 14 }}>{result.feedback}</p>
                                    </div>
                                </div>

                                {/* Matched Skills */}
                                {result.matchedSkills?.length > 0 && (
                                    <div className="card mb-2">
                                        <div className="card-body">
                                            <h4 style={{ fontWeight: 600, color: '#10b981', marginBottom: 12 }}>✅ Matched Skills</h4>
                                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                                                {result.matchedSkills.map(s => <span key={s} style={styles.matchedBadge}>{s}</span>)}
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Missing Skills */}
                                {result.missingSkills?.length > 0 && (
                                    <div className="card mb-2">
                                        <div className="card-body">
                                            <h4 style={{ fontWeight: 600, color: '#ef4444', marginBottom: 12 }}>❌ Missing Skills</h4>
                                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                                                {result.missingSkills.map(s => <span key={s} style={styles.missingBadge}>{s}</span>)}
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Suggestion */}
                                {result.suggestion && (
                                    <div className="card">
                                        <div className="card-body">
                                            <h4 style={{ fontWeight: 600, marginBottom: 8 }}>💡 How to Improve</h4>
                                            <p style={{ fontSize: 14, color: '#475569', lineHeight: 1.7 }}>{result.suggestion}</p>
                                            <div style={{ marginTop: 16, display: 'flex', gap: 8 }}>
                                                <Link to="/build-resume" className="btn btn-sm btn-primary">Update Resume</Link>
                                                <Link to="/cover-letter" className="btn btn-sm btn-secondary">Write Cover Letter</Link>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div style={styles.emptyState}>
                                <div style={{ fontSize: 64, marginBottom: 16 }}>🎯</div>
                                <h3 style={{ fontWeight: 600, marginBottom: 8 }}>No Analysis Yet</h3>
                                <p style={{ color: '#64748b', fontSize: 14 }}>Paste a job description on the left and click "Match My Resume" to see your compatibility score.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

const styles = {
    header:       { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24, flexWrap: 'wrap', gap: 16 },
    title:        { fontSize: 28, fontWeight: 700, color: '#0f172a' },
    matchedBadge: { background: 'rgba(16,185,129,0.1)', color: '#10b981', padding: '4px 12px', borderRadius: 20, fontSize: 13, fontWeight: 500 },
    missingBadge: { background: 'rgba(239,68,68,0.1)',  color: '#ef4444', padding: '4px 12px', borderRadius: 20, fontSize: 13, fontWeight: 500 },
    emptyState:   { background: '#fff', borderRadius: 12, border: '1px solid #e2e8f0', padding: 48, textAlign: 'center' },
};
