import React from 'react';
import { Link } from 'react-router-dom';

const features = [
    { icon: '✦', color: '#7c6ff7', title: 'AI Resume Writer', desc: 'Transforms your draft into a powerful, ATS-ready resume with action verbs and quantified results.' },
    { icon: '◎', color: '#06d6a0', title: 'ATS Score Checker', desc: 'Know your score before you apply. Get specific tips to pass automated screening systems.' },
    { icon: '⊕', color: '#f97316', title: 'Job Matcher',       desc: 'Paste any job description and instantly see your match score, missing skills, and improvements.' },
    { icon: '✉', color: '#ec4899', title: 'Cover Letter AI',  desc: 'Generate tailored, compelling cover letters for each application in under 10 seconds.' },
    { icon: '⊞', color: '#fbbf24', title: 'PDF Upload & Parse', desc: 'Already have a resume? Upload your PDF and let AI auto-fill your entire profile instantly.' },
    { icon: '◈', color: '#a78bfa', title: 'Application Tracker', desc: 'Track every application from saved to offer in one beautiful, organized dashboard.' },
];

export default function Home() {
    return (
        <div>
            {/* Hero */}
            <section style={styles.hero}>
                <div style={styles.heroBg} />
                <div style={styles.heroInner}>
                    <div style={styles.pill}>
                        <span style={styles.pillDot} />
                        Powered by Groq AI — Free Forever
                    </div>
                    <h1 style={styles.heroTitle}>
                        Build Resumes That<br />
                        <span style={styles.gradient}>Actually Get Interviews</span>
                    </h1>
                    <p style={styles.heroSub}>
                        AI-powered tools to craft, optimize, and track your job applications.<br />
                        From resume to offer — all in one place.
                    </p>
                    <div style={styles.heroActions}>
                        <Link to="/register" style={styles.ctaPrimary}>Start for Free →</Link>
                        <Link to="/login"    style={styles.ctaSecondary}>I have an account</Link>
                    </div>
                    <p style={styles.heroNote}>No credit card · No setup · Just results</p>
                </div>

                {/* Floating resume card */}
                <div style={styles.heroCard}>
                    <div style={styles.cardGlow} />
                    <div style={styles.cardInner}>
                        <div style={styles.cardHeader}>
                            <div style={styles.cardAvatar}>AK</div>
                            <div>
                                <div style={styles.cardName}>Akhil Kumar</div>
                                <div style={styles.cardRole}>Full Stack Developer</div>
                            </div>
                            <div style={styles.atsChip}>ATS 94</div>
                        </div>
                        <div style={styles.cardSkills}>
                            {['React', 'Node.js', 'MongoDB', 'AWS', 'Python', 'Docker'].map(s => (
                                <span key={s} style={styles.skillChip}>{s}</span>
                            ))}
                        </div>
                        <div style={styles.cardBar}>
                            <div style={styles.cardBarLabel}><span>Match Score</span><span style={{color:'#06d6a0'}}>91%</span></div>
                            <div style={styles.barTrack}><div style={{...styles.barFill, width:'91%'}} /></div>
                        </div>
                        <div style={styles.cardAI}>
                            <span style={{fontSize:11}}>✦</span> AI Improved · 2 min ago
                        </div>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section style={styles.featuresSection}>
                <div className="container">
                    <div style={styles.sectionHead}>
                        <div style={styles.sectionLabel}>FEATURES</div>
                        <h2 style={styles.sectionTitle}>Everything to Land Your Dream Job</h2>
                        <p style={styles.sectionSub}>Powerful AI, zero cost. Built for serious job seekers.</p>
                    </div>
                    <div className="grid-3" style={{marginTop: 48, gap: 16}}>
                        {features.map((f) => (
                            <div key={f.title} style={styles.featureCard}>
                                <div style={{...styles.featureIconWrap, background: f.color + '15', border: `1px solid ${f.color}25`}}>
                                    <span style={{...styles.featureIcon, color: f.color}}>{f.icon}</span>
                                </div>
                                <h3 style={styles.featureTitle}>{f.title}</h3>
                                <p style={styles.featureDesc}>{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section style={styles.ctaSection}>
                <div style={styles.ctaGlow} />
                <div className="container" style={{textAlign:'center', position:'relative'}}>
                    <h2 style={styles.ctaTitle}>Ready to Get Hired?</h2>
                    <p style={styles.ctaSub}>Join job seekers who landed interviews 3× faster with ResumeAI</p>
                    <Link to="/register" style={{...styles.ctaPrimary, fontSize: 15, padding: '14px 36px'}}>
                        Build Your Resume Free →
                    </Link>
                </div>
            </section>
        </div>
    );
}

const styles = {
    hero: {
        minHeight: '92vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
        gap: 64, padding: '80px 40px', flexWrap: 'wrap', position: 'relative', overflow: 'hidden',
    },
    heroBg: {
        position: 'absolute', inset: 0, zIndex: 0,
        background: 'radial-gradient(ellipse 70% 60% at 50% 0%, rgba(124,111,247,0.12) 0%, transparent 70%)',
        pointerEvents: 'none',
    },
    heroInner: { maxWidth: 520, position: 'relative', zIndex: 1, animation: 'fadeUp 0.6s ease both' },
    pill: {
        display: 'inline-flex', alignItems: 'center', gap: 8,
        background: 'rgba(6,214,160,0.08)', border: '1px solid rgba(6,214,160,0.2)',
        color: '#06d6a0', padding: '6px 14px', borderRadius: 40,
        fontSize: '12.5px', fontWeight: 600, marginBottom: 24, letterSpacing: '0.02em',
    },
    pillDot: {
        width: 6, height: 6, borderRadius: '50%', background: '#06d6a0',
        boxShadow: '0 0 8px #06d6a0', display: 'inline-block',
    },
    heroTitle: {
        fontSize: 54, fontWeight: 800, lineHeight: 1.12,
        color: '#f1f5f9', marginBottom: 22, letterSpacing: '-0.02em',
        fontFamily: 'Syne, sans-serif',
    },
    gradient: {
        background: 'linear-gradient(135deg, #7c6ff7 0%, #06d6a0 100%)',
        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
    },
    heroSub: { fontSize: 17, color: '#94a3b8', lineHeight: 1.7, marginBottom: 36 },
    heroActions: { display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 18 },
    ctaPrimary: {
        display: 'inline-flex', alignItems: 'center',
        background: 'linear-gradient(135deg, #7c6ff7, #9b8df5)',
        color: '#fff', padding: '12px 26px', borderRadius: 10,
        fontSize: '14.5px', fontWeight: 600, textDecoration: 'none',
        boxShadow: '0 6px 24px rgba(124,111,247,0.4)',
        transition: 'all 0.2s',
    },
    ctaSecondary: {
        display: 'inline-flex', alignItems: 'center',
        background: 'rgba(255,255,255,0.05)', color: '#94a3b8',
        padding: '12px 26px', borderRadius: 10,
        fontSize: '14.5px', fontWeight: 500, textDecoration: 'none',
        border: '1px solid rgba(255,255,255,0.09)',
    },
    heroNote: { fontSize: '12.5px', color: '#475569' },
    heroCard: {
        position: 'relative', width: 330,
        animation: 'fadeUp 0.7s 0.15s ease both', zIndex: 1,
    },
    cardGlow: {
        position: 'absolute', inset: -20, borderRadius: 30,
        background: 'radial-gradient(ellipse at center, rgba(124,111,247,0.15) 0%, transparent 70%)',
        pointerEvents: 'none',
    },
    cardInner: {
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: 20, padding: 24,
        backdropFilter: 'blur(20px)',
        boxShadow: '0 24px 60px rgba(0,0,0,0.4)',
    },
    cardHeader: { display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 },
    cardAvatar: {
        width: 44, height: 44, borderRadius: 12,
        background: 'linear-gradient(135deg, #7c6ff7, #06d6a0)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: '#fff', fontWeight: 700, fontSize: 14, fontFamily: 'Syne, sans-serif',
        flexShrink: 0,
    },
    cardName: { fontWeight: 700, fontSize: 15, color: '#f1f5f9', fontFamily: 'Syne, sans-serif' },
    cardRole: { fontSize: '12.5px', color: '#94a3b8', marginTop: 2 },
    atsChip: {
        marginLeft: 'auto',
        background: 'rgba(6,214,160,0.12)', color: '#06d6a0',
        border: '1px solid rgba(6,214,160,0.25)',
        padding: '4px 10px', borderRadius: 20, fontSize: 12, fontWeight: 700,
    },
    cardSkills: { display: 'flex', flexWrap: 'wrap', gap: 7, marginBottom: 18 },
    skillChip: {
        background: 'rgba(124,111,247,0.1)', color: '#a78bfa',
        border: '1px solid rgba(124,111,247,0.2)',
        padding: '3px 10px', borderRadius: 20, fontSize: '11.5px', fontWeight: 500,
    },
    cardBar: { marginBottom: 16 },
    cardBarLabel: { display: 'flex', justifyContent: 'space-between', fontSize: '12.5px', color: '#94a3b8', marginBottom: 7 },
    barTrack: { height: 5, background: 'rgba(255,255,255,0.07)', borderRadius: 10, overflow: 'hidden' },
    barFill: { height: '100%', background: 'linear-gradient(90deg, #7c6ff7, #06d6a0)', borderRadius: 10 },
    cardAI: {
        display: 'flex', alignItems: 'center', gap: 6,
        background: 'linear-gradient(135deg, rgba(124,111,247,0.15), rgba(6,214,160,0.1))',
        border: '1px solid rgba(124,111,247,0.2)',
        color: '#a78bfa', padding: '8px 14px', borderRadius: 10,
        fontSize: '12.5px', fontWeight: 500,
    },
    featuresSection: { padding: '100px 0', borderTop: '1px solid rgba(255,255,255,0.05)' },
    sectionHead: { textAlign: 'center' },
    sectionLabel: { fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', color: '#7c6ff7', marginBottom: 14 },
    sectionTitle: { fontSize: 38, fontWeight: 800, color: '#f1f5f9', marginBottom: 14, fontFamily: 'Syne, sans-serif', letterSpacing: '-0.02em' },
    sectionSub: { fontSize: 16, color: '#94a3b8' },
    featureCard: {
        padding: 26, borderRadius: 16,
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(255,255,255,0.07)',
        transition: 'all 0.25s',
        cursor: 'default',
    },
    featureIconWrap: { width: 44, height: 44, borderRadius: 11, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 18 },
    featureIcon: { fontSize: 20, fontWeight: 700 },
    featureTitle: { fontSize: 16, fontWeight: 700, color: '#f1f5f9', marginBottom: 10, fontFamily: 'Syne, sans-serif' },
    featureDesc: { fontSize: '13.5px', color: '#94a3b8', lineHeight: 1.65 },
    ctaSection: {
        padding: '100px 0', position: 'relative', overflow: 'hidden',
        borderTop: '1px solid rgba(255,255,255,0.05)',
    },
    ctaGlow: {
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse 60% 80% at 50% 50%, rgba(124,111,247,0.12) 0%, transparent 70%)',
        pointerEvents: 'none',
    },
    ctaTitle: { fontSize: 42, fontWeight: 800, color: '#f1f5f9', marginBottom: 16, fontFamily: 'Syne, sans-serif', letterSpacing: '-0.02em' },
    ctaSub: { fontSize: 17, color: '#94a3b8', marginBottom: 40 },
};
