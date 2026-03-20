import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 10);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const handleLogout = () => { logout(); navigate('/'); };
    const isActive = (path) => location.pathname === path;

    return (
        <nav style={{
            ...styles.nav,
            background: scrolled ? 'rgba(8,11,20,0.92)' : 'rgba(8,11,20,0.7)',
            boxShadow: scrolled ? '0 1px 0 rgba(255,255,255,0.06)' : 'none',
        }}>
            <div style={styles.container}>
                <Link to="/" style={styles.brand}>
                    <div style={styles.logoBox}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="#7c6ff7" strokeWidth="2" strokeLinecap="round"/>
                            <polyline points="14,2 14,8 20,8" stroke="#7c6ff7" strokeWidth="2" strokeLinecap="round"/>
                            <line x1="16" y1="13" x2="8" y2="13" stroke="#06d6a0" strokeWidth="2" strokeLinecap="round"/>
                            <line x1="16" y1="17" x2="8" y2="17" stroke="#06d6a0" strokeWidth="2" strokeLinecap="round"/>
                        </svg>
                    </div>
                    <span style={styles.brandText}>Resume<span style={styles.brandAccent}>AI</span></span>
                </Link>

                {user ? (
                    <div style={styles.navLinks}>
                        {[
                            ['/dashboard',    'Dashboard'],
                            ['/build-resume', 'Builder'],
                            ['/job-matcher',  'Job Matcher'],
                            ['/applications', 'Applications'],
                            ['/cover-letter', 'Cover Letter'],
                        ].map(([path, label]) => (
                            <Link key={path} to={path} style={{
                                ...styles.link,
                                ...(isActive(path) ? styles.activeLink : {})
                            }}>
                                {label}
                                {isActive(path) && <span style={styles.activeDot} />}
                            </Link>
                        ))}
                        <div style={styles.userPill}>
                            <div style={styles.avatar}>{user.name?.[0]?.toUpperCase()}</div>
                            <span style={styles.userName}>{user.name?.split(' ')[0]}</span>
                            <button onClick={handleLogout} style={styles.logoutBtn}>↪</button>
                        </div>
                    </div>
                ) : (
                    <div style={styles.navLinks}>
                        <Link to="/login" style={styles.link}>Sign in</Link>
                        <Link to="/register" style={styles.getStarted}>Get Started →</Link>
                    </div>
                )}
            </div>
        </nav>
    );
}

const styles = {
    nav: {
        position: 'sticky', top: 0, zIndex: 100,
        backdropFilter: 'blur(20px)',
        transition: 'all 0.3s ease',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
    },
    container: {
        maxWidth: 1200, margin: '0 auto', padding: '0 28px',
        height: 68, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    },
    brand: {
        display: 'flex', alignItems: 'center', gap: 10,
        textDecoration: 'none',
    },
    logoBox: {
        width: 36, height: 36,
        background: 'rgba(124,111,247,0.12)',
        border: '1px solid rgba(124,111,247,0.25)',
        borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center',
    },
    brandText: { fontSize: 18, fontWeight: 800, color: '#f1f5f9', fontFamily: 'Syne, sans-serif', letterSpacing: '-0.01em' },
    brandAccent: { color: '#7c6ff7' },
    navLinks: { display: 'flex', alignItems: 'center', gap: 2 },
    link: {
        position: 'relative',
        textDecoration: 'none', color: '#94a3b8',
        fontSize: '13.5px', fontWeight: 500,
        padding: '6px 12px', borderRadius: 7,
        transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: 6,
    },
    activeLink: { color: '#f1f5f9', background: 'rgba(255,255,255,0.06)' },
    activeDot: {
        width: 5, height: 5, borderRadius: '50%',
        background: '#7c6ff7', display: 'inline-block',
    },
    userPill: {
        display: 'flex', alignItems: 'center', gap: 8,
        background: 'rgba(255,255,255,0.05)',
        border: '1px solid rgba(255,255,255,0.09)',
        borderRadius: 40, padding: '5px 5px 5px 5px',
        marginLeft: 8,
    },
    avatar: {
        width: 28, height: 28,
        background: 'linear-gradient(135deg, #7c6ff7, #06d6a0)',
        borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 12, fontWeight: 700, color: '#fff',
    },
    userName: { fontSize: 13, fontWeight: 500, color: '#f1f5f9', paddingRight: 2 },
    logoutBtn: {
        width: 26, height: 26, borderRadius: '50%',
        border: '1px solid rgba(255,255,255,0.1)',
        background: 'rgba(255,255,255,0.06)',
        color: '#94a3b8', cursor: 'pointer', fontSize: 13,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
    },
    getStarted: {
        textDecoration: 'none', marginLeft: 6,
        background: 'linear-gradient(135deg, #7c6ff7, #9b8df5)',
        color: '#fff', padding: '8px 18px', borderRadius: 8,
        fontSize: '13.5px', fontWeight: 600,
        boxShadow: '0 4px 16px rgba(124,111,247,0.3)',
    },
};
