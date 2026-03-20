import React, { useState } from 'react';
import api from '../api/api';
import toast from 'react-hot-toast';

export default function CoverLetter() {
    const [company,     setCompany]     = useState('');
    const [jobDesc,     setJobDesc]     = useState('');
    const [letter,      setLetter]      = useState('');
    const [loading,     setLoading]     = useState(false);
    const [copied,      setCopied]      = useState(false);

    const generate = async () => {
        if (!company.trim() || !jobDesc.trim()) return toast.error('Fill in company name and job description');
        setLoading(true);
        try {
            const res = await api.post('/resume/cover-letter', { jobDescription: jobDesc, company });
            setLetter(res.data.coverLetter);
            toast.success('Cover letter generated!');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Save your resume first');
        } finally { setLoading(false); }
    };

    const copy = () => {
        navigator.clipboard.writeText(letter);
        setCopied(true);
        toast.success('Copied to clipboard!');
        setTimeout(() => setCopied(false), 2000);
    };

    const download = () => {
        const blob = new Blob([letter], { type: 'text/plain' });
        const url  = URL.createObjectURL(blob);
        const a    = document.createElement('a');
        a.href     = url;
        a.download = `cover-letter-${company.replace(/\s+/g, '-').toLowerCase()}.txt`;
        a.click();
        URL.revokeObjectURL(url);
    };

    return (
        <div className="page">
            <div className="container">
                <div style={styles.header}>
                    <div>
                        <h1 style={styles.title}>📝 Cover Letter Generator</h1>
                        <p style={{ color: '#64748b', marginTop: 4 }}>Generate a tailored cover letter for any job in seconds</p>
                    </div>
                </div>

                <div className="grid-2" style={{ alignItems: 'flex-start' }}>
                    {/* Inputs */}
                    <div className="card">
                        <div className="card-header"><h3 style={{ fontWeight: 600 }}>Job Details</h3></div>
                        <div className="card-body">
                            <div className="form-group">
                                <label className="form-label">Company Name *</label>
                                <input className="form-control" placeholder="e.g. Google, Infosys, Startup XYZ" value={company} onChange={e => setCompany(e.target.value)} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Job Description *</label>
                                <textarea className="form-control" rows={10} placeholder="Paste the full job description here..." value={jobDesc} onChange={e => setJobDesc(e.target.value)} />
                            </div>
                            <button onClick={generate} className="btn btn-primary btn-block" disabled={loading}>
                                {loading ? <><span className="spinner"></span> Writing your letter...</> : '✨ Generate Cover Letter'}
                            </button>
                            <p style={{ fontSize: 12, color: '#94a3b8', textAlign: 'center', marginTop: 10 }}>
                                AI will use your saved resume to personalize this letter
                            </p>
                        </div>
                    </div>

                    {/* Output */}
                    <div>
                        {letter ? (
                            <div className="card">
                                <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <h3 style={{ fontWeight: 600 }}>Your Cover Letter</h3>
                                    <div style={{ display: 'flex', gap: 8 }}>
                                        <button onClick={copy}     className="btn btn-sm btn-secondary">{copied ? '✅ Copied!' : '📋 Copy'}</button>
                                        <button onClick={download} className="btn btn-sm btn-secondary">⬇️ Download</button>
                                        <button onClick={generate} className="btn btn-sm btn-outline" disabled={loading}>🔄 Regenerate</button>
                                    </div>
                                </div>
                                <div className="card-body">
                                    <textarea
                                        className="form-control"
                                        rows={20}
                                        value={letter}
                                        onChange={e => setLetter(e.target.value)}
                                        style={{ fontSize: 14, lineHeight: 1.8, fontFamily: 'Georgia, serif' }}
                                    />
                                    <p style={{ fontSize: 12, color: '#94a3b8', marginTop: 8 }}>✏️ You can edit the letter directly above</p>
                                </div>
                            </div>
                        ) : (
                            <div style={styles.empty}>
                                <div style={{ fontSize: 64, marginBottom: 16 }}>📝</div>
                                <h3 style={{ fontWeight: 600, marginBottom: 8 }}>No Cover Letter Yet</h3>
                                <p style={{ color: '#64748b', fontSize: 14, lineHeight: 1.6 }}>
                                    Fill in the company name and job description on the left, then click "Generate Cover Letter".
                                    <br /><br />
                                    Make sure you've <strong>saved your resume</strong> first so the AI can personalize the letter.
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

const styles = {
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24, flexWrap: 'wrap', gap: 16 },
    title:  { fontSize: 28, fontWeight: 700, color: '#0f172a' },
    empty:  { background: '#fff', borderRadius: 12, border: '1px solid #e2e8f0', padding: 48, textAlign: 'center' },
};
