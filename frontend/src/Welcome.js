import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const styles = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    background: #0a0a0f;
    font-family: 'DM Mono', monospace;
    overflow: hidden;
  }

  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }

  @keyframes slideUp {
    from { opacity: 0; transform: translateY(24px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @keyframes scaleIn {
    from { opacity: 0; transform: scale(0.7); }
    to { opacity: 1; transform: scale(1); }
  }

  @keyframes floatOrb1 {
    0%, 100% { transform: translate(0,0) scale(1); }
    50% { transform: translate(40px,-60px) scale(1.1); }
  }

  @keyframes floatOrb2 {
    0%, 100% { transform: translate(0,0) scale(1); }
    50% { transform: translate(-50px,40px) scale(1.05); }
  }

  @keyframes checkDraw {
    from { stroke-dashoffset: 40; opacity: 0; }
    to { stroke-dashoffset: 0; opacity: 1; }
  }

  @keyframes ringExpand {
    0% { transform: scale(0.5); opacity: 0; }
    60% { transform: scale(1.1); opacity: 1; }
    100% { transform: scale(1); opacity: 1; }
  }

  @keyframes badgePop {
    0% { transform: scale(0); opacity: 0; }
    60% { transform: scale(1.1); }
    80% { transform: scale(0.95); }
    100% { transform: scale(1); opacity: 1; }
  }

  @keyframes tagReveal {
    from { opacity: 0; transform: translateY(8px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .welcome-root {
    min-height: 100vh;
    display: flex; align-items: center; justify-content: center;
    background: #0a0a0f;
    position: relative;
    animation: fadeIn 0.5s ease;
  }

  .bg-grid {
    position: fixed; inset: 0; z-index: 0; pointer-events: none;
    background-image:
      linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px);
    background-size: 48px 48px;
    opacity: 0.5;
  }

  .orb { position: fixed; border-radius: 50%; filter: blur(90px); pointer-events: none; z-index: 0; }
  .orb-1 {
    width: 500px; height: 500px;
    background: radial-gradient(circle, rgba(34,197,94,0.14) 0%, transparent 70%);
    top: -150px; right: -100px;
    animation: floatOrb1 20s ease-in-out infinite;
  }
  .orb-2 {
    width: 420px; height: 420px;
    background: radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%);
    bottom: -120px; left: -80px;
    animation: floatOrb2 25s ease-in-out infinite;
  }

  .card {
    position: relative; z-index: 1;
    width: 100%; max-width: 440px; margin: 20px;
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 20px;
    padding: 52px 40px 48px;
    backdrop-filter: blur(12px);
    box-shadow: 0 32px 80px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.06);
    text-align: center;
    animation: slideUp 0.7s cubic-bezier(0.22,1,0.36,1) both;
  }

  .success-ring {
    width: 80px; height: 80px; margin: 0 auto 28px;
    background: rgba(34,197,94,0.1);
    border: 1.5px solid rgba(34,197,94,0.3);
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    animation: ringExpand 0.6s cubic-bezier(0.22,1,0.36,1) both;
    animation-delay: 0.1s;
    opacity: 0;
    box-shadow: 0 0 32px rgba(34,197,94,0.15);
  }

  .check-svg { width: 32px; height: 32px; }
  .check-path {
    stroke: #4ade80;
    stroke-width: 2.5;
    stroke-linecap: round;
    stroke-linejoin: round;
    fill: none;
    stroke-dasharray: 40;
    stroke-dashoffset: 40;
    animation: checkDraw 0.4s ease forwards;
    animation-delay: 0.45s;
  }

  .welcome-title {
    font-family: 'Syne', sans-serif;
    font-size: 28px;
    font-weight: 800;
    color: #ffffff;
    letter-spacing: -0.5px;
    margin-bottom: 8px;
    animation: slideUp 0.6s ease both;
    animation-delay: 0.2s;
    opacity: 0;
  }

  .welcome-sub {
    font-size: 13px;
    color: rgba(255,255,255,0.35);
    letter-spacing: 0.2px;
    line-height: 1.6;
    animation: slideUp 0.6s ease both;
    animation-delay: 0.3s;
    opacity: 0;
  }

  .username-badge {
    display: inline-flex; align-items: center; gap: 8px;
    background: rgba(99,102,241,0.1);
    border: 1px solid rgba(99,102,241,0.25);
    border-radius: 100px;
    padding: 8px 18px 8px 12px;
    margin: 24px 0 32px;
    animation: badgePop 0.5s cubic-bezier(0.22,1,0.36,1) both;
    animation-delay: 0.4s;
    opacity: 0;
  }

  .badge-avatar {
    width: 28px; height: 28px;
    background: linear-gradient(135deg, #6366f1, #8b5cf6);
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-family: 'Syne', sans-serif;
    font-size: 12px;
    font-weight: 700;
    color: #fff;
    flex-shrink: 0;
  }

  .badge-name {
    font-family: 'Syne', sans-serif;
    font-size: 14px;
    font-weight: 700;
    color: #fff;
  }

  .stats-row {
    display: grid; grid-template-columns: 1fr 1fr 1fr;
    gap: 10px; margin-bottom: 32px;
  }

  .stat-box {
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 10px;
    padding: 14px 10px;
    animation: tagReveal 0.5s ease both;
    opacity: 0;
  }

  .stat-box:nth-child(1) { animation-delay: 0.5s; }
  .stat-box:nth-child(2) { animation-delay: 0.6s; }
  .stat-box:nth-child(3) { animation-delay: 0.7s; }

  .stat-value {
    font-family: 'Syne', sans-serif;
    font-size: 18px; font-weight: 800;
    color: #fff; margin-bottom: 4px;
  }

  .stat-label {
    font-size: 9px;
    color: rgba(255,255,255,0.25);
    text-transform: uppercase; letter-spacing: 1px;
  }

  .btn-logout {
    width: 100%;
    padding: 13px;
    background: rgba(255,255,255,0.05);
    color: rgba(255,255,255,0.6);
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 10px;
    font-family: 'DM Mono', monospace;
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.5px;
    cursor: pointer;
    transition: all 0.2s;
    display: flex; align-items: center; justify-content: center; gap: 8px;
    animation: slideUp 0.5s ease both;
    animation-delay: 0.75s;
    opacity: 0;
  }

  .btn-logout:hover {
    background: rgba(244,63,94,0.08);
    border-color: rgba(244,63,94,0.2);
    color: #f87171;
  }
`;

const STORAGE_KEY = 'rememberedUsername';

const Welcome = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [loginTime, setLoginTime] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setUsername(saved);
    } else {
      // If no username found (navigated directly), redirect to login
      navigate('/');
    }

    const now = new Date();
    setLoginTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
  }, [navigate]);

  const handleLogout = () => {
    navigate('/');
  };

  const avatarInitial = username ? username.charAt(0).toUpperCase() : '?';

  return (
    <>
      <style>{styles}</style>
      <div className="welcome-root">
        <div className="bg-grid" />
        <div className="orb orb-1" />
        <div className="orb orb-2" />

        <div className="card">
          {/* Success Icon */}
          <div className="success-ring">
            <svg className="check-svg" viewBox="0 0 32 32">
              <polyline className="check-path" points="7,17 13,23 25,10" />
            </svg>
          </div>

          <h1 className="welcome-title">Authentication successful</h1>
          <p className="welcome-sub">You have been verified and granted access to the system.</p>

          {/* Username Badge */}
          <div className="username-badge">
            <div className="badge-avatar">{avatarInitial}</div>
            <span className="badge-name">{username}</span>
          </div>

          {/* Stats */}
          <div className="stats-row">
            <div className="stat-box">
              <div className="stat-value" style={{ color: '#4ade80' }}>✓</div>
              <div className="stat-label">Verified</div>
            </div>
            <div className="stat-box">
              <div className="stat-value" style={{ fontSize: '13px', paddingTop: '2px' }}>{loginTime}</div>
              <div className="stat-label">Login time</div>
            </div>
            <div className="stat-box">
              <div className="stat-value" style={{ color: '#a78bfa' }}>Admin</div>
              <div className="stat-label">Role</div>
            </div>
          </div>

          {/* Logout */}
          <button className="btn-logout" onClick={handleLogout}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
              <polyline points="16 17 21 12 16 7"/>
              <line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
            Sign out
          </button>
        </div>
      </div>
    </>
  );
};

export default Welcome;
