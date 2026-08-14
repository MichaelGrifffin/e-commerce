import React, { useState } from 'react';
import { X, Mail, Phone, Lock, User, Send } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function AuthModal() {
  const { isAuthModalOpen, setIsAuthModalOpen, login, register } = useAuth();
  const { showToast } = useToast();

  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [identifierType, setIdentifierType] = useState('email'); // 'email' or 'phone'
  const [loginMethod, setLoginMethod] = useState('password'); // 'password' or 'otp'
  
  // Form fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isAuthModalOpen) return null;

  // Send OTP handler simulation
  const handleSendOtp = async () => {
    const target = identifierType === 'email' ? email : phone;
    if (!target) {
      showToast(`Please enter your ${identifierType === 'email' ? 'Email ID' : 'Mobile Phone Number'}`, 'error');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier: target })
      });
      const data = await res.json();
      setIsOtpSent(true);
      setOtp('123456');
      showToast(`OTP Code sent to ${target}`, 'success');
    } catch (err) {
      showToast('Failed to send OTP', 'error');
    } finally {
      setLoading(false);
    }
  };

  // Submit Handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const identifier = identifierType === 'email' ? email : phone;

    if (isRegisterMode) {
      const regEmail = identifierType === 'email' ? email : '';
      const regPhone = identifierType === 'phone' ? phone : '';
      await register(name, regEmail, regPhone, password, 'customer');
    } else {
      await login(identifier, password, loginMethod, otp);
    }
    setLoading(false);
  };

  return (
    <div className="modal-overlay" onClick={() => setIsAuthModalOpen(false)}>
      <div 
        className="modal-content animate-scale" 
        onClick={(e) => e.stopPropagation()}
        style={{ padding: '2rem' }}
      >
        {/* Close Button */}
        <button 
          onClick={() => setIsAuthModalOpen(false)}
          style={{ position: 'absolute', top: '1.25rem', right: '1.25rem', color: 'var(--text-muted)' }}
        >
          <X size={20} />
        </button>

        {/* Modal Header */}
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            background: 'var(--accent-light)',
            color: 'var(--accent)',
            display: 'inline-flex',
            alignItems: 'center',
            justify: 'center',
            marginBottom: '0.75rem'
          }}>
            <User size={24} />
          </div>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>
            {isRegisterMode ? 'Create your Account' : 'Welcome Back'}
          </h2>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            {isRegisterMode ? 'Sign up using Email or Mobile Phone' : 'Login using Email or Mobile Phone Number'}
          </p>
        </div>

        {/* Form Identifier Type Selector: Email vs Phone */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '8px',
          background: 'var(--bg-tertiary)',
          padding: '4px',
          borderRadius: 'var(--radius-md)',
          marginBottom: '1.25rem'
        }}>
          <button
            type="button"
            onClick={() => setIdentifierType('email')}
            style={{
              padding: '8px',
              borderRadius: 'var(--radius-sm)',
              fontWeight: 600,
              fontSize: '0.85rem',
              display: 'flex',
              alignItems: 'center',
              justify: 'center',
              gap: '6px',
              background: identifierType === 'email' ? 'var(--bg-secondary)' : 'transparent',
              color: identifierType === 'email' ? 'var(--accent)' : 'var(--text-muted)',
              boxShadow: identifierType === 'email' ? 'var(--shadow-sm)' : 'none'
            }}
          >
            <Mail size={16} />
            <span>Email ID</span>
          </button>

          <button
            type="button"
            onClick={() => setIdentifierType('phone')}
            style={{
              padding: '8px',
              borderRadius: 'var(--radius-sm)',
              fontWeight: 600,
              fontSize: '0.85rem',
              display: 'flex',
              alignItems: 'center',
              justify: 'center',
              gap: '6px',
              background: identifierType === 'phone' ? 'var(--bg-secondary)' : 'transparent',
              color: identifierType === 'phone' ? 'var(--accent)' : 'var(--text-muted)',
              boxShadow: identifierType === 'phone' ? 'var(--shadow-sm)' : 'none'
            }}
          >
            <Phone size={16} />
            <span>Mobile Phone</span>
          </button>
        </div>

        {/* Main Form */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          
          {/* Full Name for Registration */}
          {isRegisterMode && (
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '4px' }}>Full Name</label>
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                <User size={18} style={{ position: 'absolute', left: '12px', color: 'var(--text-muted)' }} />
                <input
                  type="text"
                  required
                  placeholder="e.g. Alex Johnson"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  style={{ width: '100%', paddingLeft: '40px' }}
                />
              </div>
            </div>
          )}

          {/* Identifier Input (Email or Phone) */}
          {identifierType === 'email' ? (
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '4px' }}>Email Address</label>
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                <Mail size={18} style={{ position: 'absolute', left: '12px', color: 'var(--text-muted)' }} />
                <input
                  type="email"
                  required
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{ width: '100%', paddingLeft: '40px' }}
                />
              </div>
            </div>
          ) : (
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '4px' }}>Mobile Phone Number</label>
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                <Phone size={18} style={{ position: 'absolute', left: '12px', color: 'var(--text-muted)' }} />
                <input
                  type="tel"
                  required
                  placeholder="+91 9876543210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  style={{ width: '100%', paddingLeft: '40px' }}
                />
              </div>
            </div>
          )}

          {/* Login Method Toggle (Password vs OTP) */}
          {!isRegisterMode && (
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Login with:</span>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  type="button"
                  onClick={() => setLoginMethod('password')}
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    color: loginMethod === 'password' ? 'var(--accent)' : 'var(--text-muted)',
                    textDecoration: loginMethod === 'password' ? 'underline' : 'none'
                  }}
                >
                  Password
                </button>
                <span style={{ color: 'var(--border-color)' }}>|</span>
                <button
                  type="button"
                  onClick={() => setLoginMethod('otp')}
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    color: loginMethod === 'otp' ? 'var(--accent)' : 'var(--text-muted)',
                    textDecoration: loginMethod === 'otp' ? 'underline' : 'none'
                  }}
                >
                  OTP Code
                </button>
              </div>
            </div>
          )}

          {/* Password Input */}
          {(isRegisterMode || loginMethod === 'password') && (
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '4px' }}>Password</label>
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                <Lock size={18} style={{ position: 'absolute', left: '12px', color: 'var(--text-muted)' }} />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={{ width: '100%', paddingLeft: '40px' }}
                />
              </div>
            </div>
          )}

          {/* OTP Verification Mode */}
          {!isRegisterMode && loginMethod === 'otp' && (
            <div>
              <div style={{ display: 'flex', gap: '8px', marginBottom: '4px' }}>
                <input
                  type="text"
                  placeholder="Enter OTP Code"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  style={{ flex: 1 }}
                />
                <button
                  type="button"
                  onClick={handleSendOtp}
                  disabled={loading}
                  className="btn btn-secondary btn-sm"
                >
                  <Send size={14} />
                  <span>{isOtpSent ? 'Resend OTP' : 'Send OTP'}</span>
                </button>
              </div>
              {isOtpSent && (
                <span style={{ fontSize: '0.75rem', color: 'var(--success)' }}>
                  ✓ Verification code sent to your registered contact
                </span>
              )}
            </div>
          )}

          {/* Submit Button */}
          <button type="submit" disabled={loading} className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>
            {loading ? 'Processing...' : isRegisterMode ? 'Create Account' : 'Sign In'}
          </button>
        </form>

        {/* Toggle Mode Footer */}
        <div style={{ textAlign: 'center', marginTop: '1.25rem', fontSize: '0.875rem' }}>
          <span style={{ color: 'var(--text-muted)' }}>
            {isRegisterMode ? 'Already have an account?' : "Don't have an account?"}{' '}
          </span>
          <button
            onClick={() => setIsRegisterMode(!isRegisterMode)}
            style={{ color: 'var(--accent)', fontWeight: 700 }}
          >
            {isRegisterMode ? 'Sign In' : 'Register Now'}
          </button>
        </div>

      </div>
    </div>
  );
}
