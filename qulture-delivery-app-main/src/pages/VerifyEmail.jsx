import { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import * as authService from '../services/authService';
import './styles/VerifyEmail.css';

function maskEmail(email) {
  const [local, domain] = email.split('@');
  if (!domain) return email;
  const first = local[0] || '';
  const last = local[local.length - 1] || '';
  return `${first}${'*'.repeat(Math.max(local.length - 2, 5))}${last}@${domain}`;
}

const RESEND_COOLDOWN = 60;

export default function VerifyEmail() {
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email || '';
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [error, setError] = useState('');
  const [resendStatus, setResendStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const [countdown, setCountdown] = useState(RESEND_COOLDOWN);
  const [resendCount, setResendCount] = useState(0);
  const codeRefs = useRef([]);

  // Countdown timer — restarts on mount and after each resend
  useEffect(() => {
    setCountdown(RESEND_COOLDOWN);
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [resendCount]);

  const handleVerify = async (e) => {
    e.preventDefault();
    const fullCode = code.join('');
    if (fullCode.length < 6) {
      setError('Please enter the full 6-digit code.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      await authService.verifyEmail(email, fullCode);
      navigate('/login', { state: { verified: true } });
    } catch (err) {
      const errCode = err.response?.data?.error;
      if (errCode === 'invalid_code') {
        setError('Incorrect or expired code. Please try again.');
      } else {
        setError('Something went wrong. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setError('');
    setResendStatus('');
    try {
      await authService.resendVerification(email);
      setResendStatus('A new code has been sent to your email.');
      setCode(['', '', '', '', '', '']);
      codeRefs.current[0]?.focus();
      setResendCount((c) => c + 1);
    } catch (err) {
      const errCode = err.response?.data?.error;
      if (errCode === 'rate_limited') {
        setError('Please wait before requesting another code.');
      } else {
        setError('Failed to resend code. Please try again.');
      }
    }
  };

  const handleCodeChange = (index, value) => {
    if (value.length > 1) {
      // Handle paste
      const digits = value.replace(/\D/g, '').slice(0, 6).split('');
      const newCode = [...code];
      digits.forEach((d, i) => {
        if (index + i < 6) newCode[index + i] = d;
      });
      setCode(newCode);
      const nextIndex = Math.min(index + digits.length, 5);
      codeRefs.current[nextIndex]?.focus();
      return;
    }

    const digit = value.replace(/\D/g, '');
    const newCode = [...code];
    newCode[index] = digit;
    setCode(newCode);

    if (digit && index < 5) {
      codeRefs.current[index + 1]?.focus();
    }
  };

  const handleCodeKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      codeRefs.current[index - 1]?.focus();
    }
  };

  return (
    <div className="ve-page">
      {/* Top Nav */}
      <nav className="ve-nav">
        <button
          className="ve-nav__back"
          type="button"
          aria-label="Back"
          onClick={() => navigate(-1)}
        >
          <ChevronLeft size={24} />
        </button>
      </nav>

      {/* Body */}
      <div className="ve-body">
        <h1 className="ve-title">Verify Email</h1>
        <p className="ve-subtitle">
          A verification code is sent to {maskEmail(email)}
        </p>

        {error && <p className="ve-error">{error}</p>}
        {resendStatus && <p className="ve-success">{resendStatus}</p>}

        <form onSubmit={handleVerify}>
          <div className="ve-code-group">
            {code.map((digit, i) => (
              <input
                key={i}
                ref={(el) => (codeRefs.current[i] = el)}
                className="ve-code-input"
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={digit}
                onChange={(e) => handleCodeChange(i, e.target.value)}
                onKeyDown={(e) => handleCodeKeyDown(i, e)}
                autoFocus={i === 0}
              />
            ))}
          </div>

          <button className="ve-btn" type="submit" disabled={loading}>
            {loading ? 'Verifying...' : 'Verify'}
          </button>
        </form>

        <p className="ve-footer">
          Didn't receive code?{' '}
          <button
            className="ve-footer__link"
            type="button"
            onClick={handleResend}
            disabled={countdown > 0}
          >
            {countdown > 0 ? `Resend in ${countdown}s` : 'Resend'}
          </button>
        </p>
      </div>
    </div>
  );
}
