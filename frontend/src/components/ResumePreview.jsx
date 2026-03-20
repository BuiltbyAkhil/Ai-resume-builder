import React from 'react';
import { useReactToPrint } from 'react-to-print';

export default function ResumePreview({ resume, printRef }) {
    const handlePrint = useReactToPrint({ content: () => printRef.current });
    const p = resume?.personalInfo || {};

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 16 }}>
                <button onClick={handlePrint} className="btn btn-primary">🖨️ Download PDF</button>
            </div>
            <div ref={printRef} style={styles.page}>
                {/* Header */}
                <div style={styles.header}>
                    <h1 style={styles.name}>{p.fullName || 'Your Name'}</h1>
                    <div style={styles.contact}>
                        {p.email    && <span>✉ {p.email}</span>}
                        {p.phone    && <span>📞 {p.phone}</span>}
                        {p.location && <span>📍 {p.location}</span>}
                        {p.linkedin && <span>🔗 {p.linkedin}</span>}
                        {p.github   && <span>💻 {p.github}</span>}
                        {p.website  && <span>🌐 {p.website}</span>}
                    </div>
                </div>

                {/* Summary */}
                {resume.summary && (
                    <Section title="Professional Summary">
                        <p style={styles.summaryText}>{resume.summary}</p>
                    </Section>
                )}

                {/* Experience */}
                {resume.experience?.length > 0 && resume.experience[0].company && (
                    <Section title="Work Experience">
                        {resume.experience.map((exp, i) => (
                            <div key={i} style={styles.entry}>
                                <div style={styles.entryHeader}>
                                    <div>
                                        <div style={styles.entryTitle}>{exp.role}</div>
                                        <div style={styles.entrySubtitle}>{exp.company}</div>
                                    </div>
                                    <div style={styles.entryDate}>{exp.startDate} — {exp.current ? 'Present' : exp.endDate}</div>
                                </div>
                                {exp.description && <p style={styles.entryDesc}>{exp.description}</p>}
                            </div>
                        ))}
                    </Section>
                )}

                {/* Education */}
                {resume.education?.length > 0 && resume.education[0].institution && (
                    <Section title="Education">
                        {resume.education.map((edu, i) => (
                            <div key={i} style={styles.entry}>
                                <div style={styles.entryHeader}>
                                    <div>
                                        <div style={styles.entryTitle}>{edu.degree} in {edu.field}</div>
                                        <div style={styles.entrySubtitle}>{edu.institution}</div>
                                    </div>
                                    <div style={styles.entryDate}>{edu.year}{edu.grade && ` • ${edu.grade}`}</div>
                                </div>
                            </div>
                        ))}
                    </Section>
                )}

                {/* Skills */}
                {resume.skills?.length > 0 && (
                    <Section title="Skills">
                        <div style={styles.skillsWrap}>
                            {resume.skills.map(s => <span key={s} style={styles.skillBadge}>{s}</span>)}
                        </div>
                    </Section>
                )}

                {/* Projects */}
                {resume.projects?.length > 0 && resume.projects[0].name && (
                    <Section title="Projects">
                        {resume.projects.map((proj, i) => (
                            <div key={i} style={styles.entry}>
                                <div style={styles.entryHeader}>
                                    <div style={styles.entryTitle}>{proj.name}</div>
                                    {proj.tech && <div style={styles.entryDate}>{proj.tech}</div>}
                                </div>
                                {proj.description && <p style={styles.entryDesc}>{proj.description}</p>}
                                {proj.link && <a href={proj.link} style={styles.link}>{proj.link}</a>}
                            </div>
                        ))}
                    </Section>
                )}

                {/* Certifications */}
                {resume.certifications?.length > 0 && resume.certifications[0].name && (
                    <Section title="Certifications">
                        {resume.certifications.map((cert, i) => (
                            <div key={i} style={{ ...styles.entry, display: 'flex', justifyContent: 'space-between' }}>
                                <div>
                                    <span style={styles.entryTitle}>{cert.name}</span>
                                    {cert.issuer && <span style={{ color: '#64748b', marginLeft: 8, fontSize: 13 }}>— {cert.issuer}</span>}
                                </div>
                                {cert.year && <span style={styles.entryDate}>{cert.year}</span>}
                            </div>
                        ))}
                    </Section>
                )}
            </div>
        </div>
    );
}

const Section = ({ title, children }) => (
    <div style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: '#6366f1', textTransform: 'uppercase', letterSpacing: 1, borderBottom: '2px solid #6366f1', paddingBottom: 4, marginBottom: 12 }}>{title}</div>
        {children}
    </div>
);

const styles = {
    page:         { background: '#fff', padding: '40px 48px', maxWidth: 800, margin: '0 auto', boxShadow: '0 4px 24px rgba(0,0,0,0.1)', fontFamily: 'Inter, sans-serif', fontSize: 14, lineHeight: 1.6, color: '#1e293b' },
    header:       { textAlign: 'center', marginBottom: 24, paddingBottom: 20, borderBottom: '1px solid #e2e8f0' },
    name:         { fontSize: 28, fontWeight: 700, color: '#0f172a', marginBottom: 10 },
    contact:      { display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '6px 16px', fontSize: 13, color: '#64748b' },
    summaryText:  { color: '#475569', lineHeight: 1.7 },
    entry:        { marginBottom: 14 },
    entryHeader:  { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 },
    entryTitle:   { fontWeight: 600, color: '#0f172a', fontSize: 15 },
    entrySubtitle:{ color: '#6366f1', fontSize: 13, marginTop: 2 },
    entryDate:    { fontSize: 12, color: '#94a3b8', whiteSpace: 'nowrap' },
    entryDesc:    { color: '#475569', fontSize: 13, whiteSpace: 'pre-line' },
    skillsWrap:   { display: 'flex', flexWrap: 'wrap', gap: 8 },
    skillBadge:   { background: '#f1f5f9', color: '#475569', padding: '3px 12px', borderRadius: 4, fontSize: 13 },
    link:         { color: '#6366f1', fontSize: 12, textDecoration: 'none' },
};
