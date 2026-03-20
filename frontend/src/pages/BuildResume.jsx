import React, { useState, useEffect, useRef } from 'react';
import api from '../api/api';
import toast from 'react-hot-toast';
import ResumePreview from '../components/ResumePreview';

const emptyResume = {
    personalInfo: { fullName: '', email: '', phone: '', location: '', linkedin: '', github: '', website: '' },
    summary: '',
    experience: [{ company: '', role: '', startDate: '', endDate: '', current: false, description: '' }],
    education:  [{ institution: '', degree: '', field: '', year: '', grade: '' }],
    skills: [],
    projects: [{ name: '', description: '', tech: '', link: '' }],
    certifications: [{ name: '', issuer: '', year: '' }],
};

export default function BuildResume() {
    const [resume,       setResume]       = useState(emptyResume);
    const [activeTab,    setActiveTab]    = useState('personal');
    const [saving,       setSaving]       = useState(false);
    const [improving,    setImproving]    = useState(false);
    const [scoring,      setScoring]      = useState(false);
    const [uploading,    setUploading]    = useState(false);
    const [skillInput,   setSkillInput]   = useState('');
    const [showPreview,  setShowPreview]  = useState(false);
    const [atsResult,    setAtsResult]    = useState(null);
    const printRef = useRef();
    const fileInputRef = useRef();

    useEffect(() => {
        api.get('/resume').then(res => { if (res.data) setResume(res.data); }).catch(() => {});
    }, []);

    const save = async () => {
        setSaving(true);
        try {
            const res = await api.post('/resume', resume);
            setResume(res.data);
            toast.success('Resume saved!');
        } catch (err) {
            toast.error('Failed to save');
        } finally { setSaving(false); }
    };

    const improve = async () => {
        setImproving(true);
        try {
            const res = await api.post('/resume/improve');
            setResume(res.data.resume);
            toast.success('Resume improved by AI!');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Save resume first');
        } finally { setImproving(false); }
    };

    const scoreResume = async () => {
        setScoring(true);
        try {
            const res = await api.post('/resume/score');
            setAtsResult(res.data);
            toast.success(`ATS Score: ${res.data.score}/100`);
        } catch (err) {
            toast.error(err.response?.data?.message || 'Save resume first');
        } finally { setScoring(false); }
    };

    const handlePdfUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        if (file.type !== 'application/pdf') return toast.error('Please upload a PDF file');
        setUploading(true);
        try {
            const formData = new FormData();
            formData.append('resume', file);
            const res = await api.post('/resume/upload-pdf', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            setResume(prev => ({ ...prev, ...res.data.resume }));
            toast.success('✅ Resume parsed! Review and save.');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to parse PDF');
        } finally {
            setUploading(false);
            fileInputRef.current.value = '';
        }
    };

    const addSkill = (e) => {
        e.preventDefault();
        if (skillInput.trim() && !resume.skills.includes(skillInput.trim())) {
            setResume({ ...resume, skills: [...resume.skills, skillInput.trim()] });
            setSkillInput('');
        }
    };
    const removeSkill = (s) => setResume({ ...resume, skills: resume.skills.filter(sk => sk !== s) });

    const updatePersonal  = (field, val) => setResume({ ...resume, personalInfo: { ...resume.personalInfo, [field]: val } });
    const updateExp       = (i, field, val) => { const e = [...resume.experience]; e[i] = { ...e[i], [field]: val }; setResume({ ...resume, experience: e }); };
    const updateEdu       = (i, field, val) => { const e = [...resume.education];  e[i] = { ...e[i], [field]: val }; setResume({ ...resume, education: e });  };
    const updateProject   = (i, field, val) => { const p = [...resume.projects];   p[i] = { ...p[i], [field]: val }; setResume({ ...resume, projects: p });   };
    const updateCert      = (i, field, val) => { const c = [...resume.certifications]; c[i] = { ...c[i], [field]: val }; setResume({ ...resume, certifications: c }); };
    const addExp          = () => setResume({ ...resume, experience: [...resume.experience, { company: '', role: '', startDate: '', endDate: '', current: false, description: '' }] });
    const addEdu          = () => setResume({ ...resume, education:  [...resume.education,  { institution: '', degree: '', field: '', year: '', grade: '' }] });
    const addProject      = () => setResume({ ...resume, projects:   [...resume.projects,   { name: '', description: '', tech: '', link: '' }] });
    const addCert         = () => setResume({ ...resume, certifications: [...resume.certifications, { name: '', issuer: '', year: '' }] });
    const removeExp       = (i) => setResume({ ...resume, experience: resume.experience.filter((_, idx) => idx !== i) });
    const removeEdu       = (i) => setResume({ ...resume, education:  resume.education.filter((_, idx) => idx !== i) });
    const removeProject   = (i) => setResume({ ...resume, projects:   resume.projects.filter((_, idx) => idx !== i) });

    const tabs = [
        { id: 'personal', label: '👤 Personal' },
        { id: 'summary',  label: '📝 Summary'  },
        { id: 'experience',label: '💼 Experience' },
        { id: 'education', label: '🎓 Education'  },
        { id: 'skills',    label: '⚡ Skills'     },
        { id: 'projects',  label: '🚀 Projects'   },
        { id: 'certs',     label: '📜 Certs'      },
    ];

    return (
        <div className="page">
            <div className="container">
                <div style={styles.header}>
                    <div>
                        <h1 style={styles.title}>Build Your Resume</h1>
                        <p style={{ color: '#64748b', marginTop: 4 }}>Fill in your details and let AI make it shine</p>
                    </div>
                    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                        {/* PDF Upload Button */}
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept=".pdf"
                            onChange={handlePdfUpload}
                            style={{ display: 'none' }}
                        />
                        <button
                            onClick={() => fileInputRef.current.click()}
                            className="btn btn-secondary"
                            disabled={uploading}
                            style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', color: '#fff', border: 'none' }}
                        >
                            {uploading ? <><span className="spinner"></span> Parsing PDF...</> : '📄 Upload Resume PDF'}
                        </button>

                        <button onClick={() => setShowPreview(!showPreview)} className="btn btn-secondary">
                            {showPreview ? '✏️ Edit' : '👁️ Preview'}
                        </button>
                        <button onClick={scoreResume} className="btn btn-secondary" disabled={scoring}>
                            {scoring ? <><span className="spinner spinner-dark"></span> Scoring...</> : '📊 ATS Score'}
                        </button>
                        <button onClick={improve} className="btn btn-secondary" disabled={improving}>
                            {improving ? <><span className="spinner spinner-dark"></span> Improving...</> : '🤖 AI Improve'}
                        </button>
                        <button onClick={save} className="btn btn-primary" disabled={saving}>
                            {saving ? <><span className="spinner"></span> Saving...</> : '💾 Save Resume'}
                        </button>
                    </div>
                </div>

                {/* Upload hint banner */}
                <div style={styles.uploadBanner}>
                    <span>💡 <strong>Already have a resume?</strong> Click "Upload Resume PDF" to auto-fill all fields instantly!</span>
                </div>

                {/* ATS Result */}
                {atsResult && (
                    <div style={styles.atsCard}>
                        <div style={styles.atsHeader}>
                            <span style={styles.atsLabel}>ATS Score</span>
                            <span style={{ ...styles.atsScoreNum, color: atsResult.score >= 70 ? '#10b981' : atsResult.score >= 50 ? '#f59e0b' : '#ef4444' }}>
                                {atsResult.score}/100
                            </span>
                        </div>
                        <div style={styles.atsBar}>
                            <div style={{ ...styles.atsBarFill, width: `${atsResult.score}%`, background: atsResult.score >= 70 ? '#10b981' : atsResult.score >= 50 ? '#f59e0b' : '#ef4444' }}></div>
                        </div>
                        <p style={{ fontSize: 14, color: '#64748b', margin: '8px 0' }}>{atsResult.feedback}</p>
                        {atsResult.improvements && <ul style={{ paddingLeft: 20 }}>{atsResult.improvements.map((t, i) => <li key={i} style={{ fontSize: 13, color: '#475569', marginBottom: 4 }}>{t}</li>)}</ul>}
                        <button onClick={() => setAtsResult(null)} style={{ marginTop: 8, background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', fontSize: 12 }}>✕ Dismiss</button>
                    </div>
                )}

                {showPreview ? (
                    <ResumePreview resume={resume} printRef={printRef} />
                ) : (
                    <div className="card">
                        {/* Tabs */}
                        <div style={styles.tabs}>
                            {tabs.map(t => (
                                <button key={t.id} onClick={() => setActiveTab(t.id)}
                                    style={{ ...styles.tab, ...(activeTab === t.id ? styles.activeTab : {}) }}>
                                    {t.label}
                                </button>
                            ))}
                        </div>

                        <div className="card-body">
                            {activeTab === 'personal' && (
                                <div>
                                    <h3 style={styles.sectionTitle}>Personal Information</h3>
                                    <div className="grid-2">
                                        {[['fullName','Full Name','Akhil M'],['email','Email','akhil@example.com'],['phone','Phone','+91 9876543210'],['location','Location','Chennai, Tamil Nadu'],['linkedin','LinkedIn URL','linkedin.com/in/akhil'],['github','GitHub URL','github.com/akhil'],['website','Portfolio URL','akhil.dev']].map(([f,l,p]) => (
                                            <div key={f} className="form-group">
                                                <label className="form-label">{l}</label>
                                                <input className="form-control" placeholder={p} value={resume.personalInfo[f] || ''} onChange={e => updatePersonal(f, e.target.value)} />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {activeTab === 'summary' && (
                                <div>
                                    <h3 style={styles.sectionTitle}>Professional Summary</h3>
                                    <p style={{ color: '#64748b', fontSize: 14, marginBottom: 16 }}>Write 2-3 sentences about your experience and goals. Use "AI Improve" to enhance it.</p>
                                    <textarea className="form-control" rows={6} placeholder="e.g. Passionate software engineer with 3 years of experience..." value={resume.summary || ''} onChange={e => setResume({ ...resume, summary: e.target.value })} />
                                </div>
                            )}

                            {activeTab === 'experience' && (
                                <div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                                        <h3 style={styles.sectionTitle}>Work Experience</h3>
                                        <button onClick={addExp} className="btn btn-sm btn-primary">+ Add</button>
                                    </div>
                                    {resume.experience.map((exp, i) => (
                                        <div key={i} style={styles.entryCard}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
                                                <span style={{ fontWeight: 600, color: '#6366f1' }}>Experience {i + 1}</span>
                                                {resume.experience.length > 1 && <button onClick={() => removeExp(i)} className="btn btn-sm btn-danger">Remove</button>}
                                            </div>
                                            <div className="grid-2">
                                                <div className="form-group"><label className="form-label">Company</label><input className="form-control" placeholder="Google" value={exp.company} onChange={e => updateExp(i, 'company', e.target.value)} /></div>
                                                <div className="form-group"><label className="form-label">Job Title</label><input className="form-control" placeholder="Software Engineer" value={exp.role} onChange={e => updateExp(i, 'role', e.target.value)} /></div>
                                                <div className="form-group"><label className="form-label">Start Date</label><input className="form-control" placeholder="Jan 2022" value={exp.startDate} onChange={e => updateExp(i, 'startDate', e.target.value)} /></div>
                                                <div className="form-group">
                                                    <label className="form-label">End Date</label>
                                                    <input className="form-control" placeholder="Dec 2023" value={exp.endDate} onChange={e => updateExp(i, 'endDate', e.target.value)} disabled={exp.current} />
                                                    <label style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 6, fontSize: 13, cursor: 'pointer' }}>
                                                        <input type="checkbox" checked={exp.current} onChange={e => updateExp(i, 'current', e.target.checked)} />
                                                        Currently working here
                                                    </label>
                                                </div>
                                            </div>
                                            <div className="form-group">
                                                <label className="form-label">Description</label>
                                                <textarea className="form-control" rows={4} placeholder="• Built REST APIs..." value={exp.description} onChange={e => updateExp(i, 'description', e.target.value)} />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {activeTab === 'education' && (
                                <div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                                        <h3 style={styles.sectionTitle}>Education</h3>
                                        <button onClick={addEdu} className="btn btn-sm btn-primary">+ Add</button>
                                    </div>
                                    {resume.education.map((edu, i) => (
                                        <div key={i} style={styles.entryCard}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
                                                <span style={{ fontWeight: 600, color: '#6366f1' }}>Education {i + 1}</span>
                                                {resume.education.length > 1 && <button onClick={() => removeEdu(i)} className="btn btn-sm btn-danger">Remove</button>}
                                            </div>
                                            <div className="grid-2">
                                                <div className="form-group"><label className="form-label">Institution</label><input className="form-control" placeholder="IIT Madras" value={edu.institution} onChange={e => updateEdu(i, 'institution', e.target.value)} /></div>
                                                <div className="form-group"><label className="form-label">Degree</label><input className="form-control" placeholder="B.Tech" value={edu.degree} onChange={e => updateEdu(i, 'degree', e.target.value)} /></div>
                                                <div className="form-group"><label className="form-label">Field of Study</label><input className="form-control" placeholder="Computer Science" value={edu.field} onChange={e => updateEdu(i, 'field', e.target.value)} /></div>
                                                <div className="form-group"><label className="form-label">Graduation Year</label><input className="form-control" placeholder="2024" value={edu.year} onChange={e => updateEdu(i, 'year', e.target.value)} /></div>
                                                <div className="form-group"><label className="form-label">Grade/CGPA</label><input className="form-control" placeholder="8.5 CGPA" value={edu.grade} onChange={e => updateEdu(i, 'grade', e.target.value)} /></div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {activeTab === 'skills' && (
                                <div>
                                    <h3 style={styles.sectionTitle}>Skills</h3>
                                    <form onSubmit={addSkill} style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
                                        <input className="form-control" placeholder="Type a skill and press Enter (e.g. React.js)" value={skillInput} onChange={e => setSkillInput(e.target.value)} style={{ flex: 1 }} />
                                        <button type="submit" className="btn btn-primary">Add</button>
                                    </form>
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                                        {resume.skills.map(skill => (
                                            <span key={skill} style={styles.skillTag}>
                                                {skill}
                                                <button onClick={() => removeSkill(skill)} style={styles.skillRemove}>✕</button>
                                            </span>
                                        ))}
                                        {resume.skills.length === 0 && <p style={{ color: '#94a3b8', fontSize: 14 }}>No skills added yet.</p>}
                                    </div>
                                </div>
                            )}

                            {activeTab === 'projects' && (
                                <div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                                        <h3 style={styles.sectionTitle}>Projects</h3>
                                        <button onClick={addProject} className="btn btn-sm btn-primary">+ Add</button>
                                    </div>
                                    {resume.projects.map((proj, i) => (
                                        <div key={i} style={styles.entryCard}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
                                                <span style={{ fontWeight: 600, color: '#6366f1' }}>Project {i + 1}</span>
                                                {resume.projects.length > 1 && <button onClick={() => removeProject(i)} className="btn btn-sm btn-danger">Remove</button>}
                                            </div>
                                            <div className="grid-2">
                                                <div className="form-group"><label className="form-label">Project Name</label><input className="form-control" placeholder="E-Commerce App" value={proj.name} onChange={e => updateProject(i, 'name', e.target.value)} /></div>
                                                <div className="form-group"><label className="form-label">Tech Stack</label><input className="form-control" placeholder="React, Node.js, MongoDB" value={proj.tech} onChange={e => updateProject(i, 'tech', e.target.value)} /></div>
                                                <div className="form-group"><label className="form-label">GitHub / Live Link</label><input className="form-control" placeholder="github.com/you/project" value={proj.link} onChange={e => updateProject(i, 'link', e.target.value)} /></div>
                                            </div>
                                            <div className="form-group"><label className="form-label">Description</label><textarea className="form-control" rows={3} placeholder="Describe the project..." value={proj.description} onChange={e => updateProject(i, 'description', e.target.value)} /></div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {activeTab === 'certs' && (
                                <div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                                        <h3 style={styles.sectionTitle}>Certifications</h3>
                                        <button onClick={addCert} className="btn btn-sm btn-primary">+ Add</button>
                                    </div>
                                    {resume.certifications.map((cert, i) => (
                                        <div key={i} style={styles.entryCard}>
                                            <div className="grid-2">
                                                <div className="form-group"><label className="form-label">Certification Name</label><input className="form-control" placeholder="AWS Certified Developer" value={cert.name} onChange={e => updateCert(i, 'name', e.target.value)} /></div>
                                                <div className="form-group"><label className="form-label">Issuing Organization</label><input className="form-control" placeholder="Amazon Web Services" value={cert.issuer} onChange={e => updateCert(i, 'issuer', e.target.value)} /></div>
                                                <div className="form-group"><label className="form-label">Year</label><input className="form-control" placeholder="2024" value={cert.year} onChange={e => updateCert(i, 'year', e.target.value)} /></div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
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
    uploadBanner: { background: 'linear-gradient(135deg, rgba(99,102,241,0.08), rgba(139,92,246,0.08))', border: '1px dashed #6366f1', borderRadius: 10, padding: '12px 16px', marginBottom: 20, fontSize: 14, color: '#4f46e5' },
    tabs:         { display: 'flex', overflowX: 'auto', borderBottom: '1px solid #e2e8f0', padding: '0 8px' },
    tab:          { padding: '14px 16px', border: 'none', background: 'none', cursor: 'pointer', fontSize: 14, fontWeight: 500, color: '#64748b', whiteSpace: 'nowrap', borderBottom: '2px solid transparent' },
    activeTab:    { color: '#6366f1', borderBottom: '2px solid #6366f1' },
    sectionTitle: { fontSize: 18, fontWeight: 600, color: '#0f172a', marginBottom: 20 },
    entryCard:    { background: '#f8fafc', borderRadius: 10, padding: 20, marginBottom: 16, border: '1px solid #e2e8f0' },
    skillTag:     { display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(99,102,241,0.08)', color: '#6366f1', padding: '6px 14px', borderRadius: 20, fontSize: 14, fontWeight: 500 },
    skillRemove:  { background: 'none', border: 'none', color: '#6366f1', cursor: 'pointer', fontSize: 12, padding: 0, lineHeight: 1 },
    atsCard:      { background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: 20, marginBottom: 20 },
    atsHeader:    { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
    atsLabel:     { fontWeight: 600, fontSize: 16 },
    atsScoreNum:  { fontSize: 28, fontWeight: 700 },
    atsBar:       { height: 8, background: '#f1f5f9', borderRadius: 4, overflow: 'hidden', marginBottom: 8 },
    atsBarFill:   { height: '100%', borderRadius: 4, transition: 'width 0.5s ease' },
};
