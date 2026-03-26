import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import './styles/ForgotPassword.css';

function maskEmail(email) {
  const [local, domain] = email.split('@');
  if (!domain) return email;
  const first = local[0] || '';
  const last = local[local.length - 1] || '';
  return `${first}${'*'.repeat(Math.max(local.length - 2, 5))}${last}@${domain}`;
}

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const codeRefs = useRef([]);

  const handleSendCode = (e) => {
    e.preventDefault();
    // TODO: integrate send-code API
    console.log('Send code to', email);
    setStep(2);
  };

  const handleVerify = (e) => {
    e.preventDefault();
    const fullCode = code.join('');
    if (fullCode.length < 6) {
      alert('Please enter the full 6-digit code');
      return;
    }
    // TODO: integrate verify-code API
    console.log('Verify code', fullCode);
    setStep(3);
  };

  const handleResend = () => {
    // TODO: integrate resend-code API
    console.log('Resend code to', email);
    setCode(['', '', '', '', '', '']);
    codeRefs.current[0]?.focus();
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

  const handleConfirmPassword = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    // TODO: integrate reset-password API
    console.log('Password reset for', email);
    navigate('/login');
  };

  const handleBack = () => {
    if (step === 3) {
      setStep(2);
    } else if (step === 2) {
      setStep(1);
    } else {
      navigate(-1);
    }
  };

  return (
    <div className="fp-page">
      {/* Top Nav */}
      <nav className="fp-nav">
        <button
          className="fp-nav__back"
          type="button"
          aria-label="Back"
          onClick={handleBack}
        >
          <ChevronLeft size={24} />
        </button>
      </nav>

      {/* Body */}
      <div className="fp-body">
        <h1 className="fp-title">Forgot Password?</h1>

        {step === 1 && (
          /* ── Step 1: Email ── */
          <form className="fp-form" onSubmit={handleSendCode}>
            <div className="fp-field">
              <label className="fp-label">
                Email<span className="fp-label__req">*</span>
              </label>
              <input
                className="fp-input"
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <button className="fp-btn" type="submit">
              Send Code
            </button>
          </form>
        )}

        {step === 2 && (
          /* ── Step 2: Verification Code ── */
          <form className="fp-form" onSubmit={handleVerify}>
            <p className="fp-subtitle">
              A verification code is sent to {maskEmail(email)}
            </p>

            <div className="fp-code-group">
              {code.map((digit, i) => (
                <input
                  key={i}
                  ref={(el) => (codeRefs.current[i] = el)}
                  className="fp-code-input"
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

            <button className="fp-btn" type="submit">
              Verify
            </button>
          </form>
        )}

        {step === 3 && (
          /* ── Step 3: New Password ── */
          <form className="fp-form" onSubmit={handleConfirmPassword}>
            <div className="fp-field">
              <label className="fp-label">
                Password<span className="fp-label__req">*</span>
              </label>
              <input
                className="fp-input"
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="fp-field">
              <label className="fp-label">
                Confirm Password<span className="fp-label__req">*</span>
              </label>
              <input
                className="fp-input"
                type="password"
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>

            <button className="fp-btn" type="submit">
              Confirm Password
            </button>
          </form>
        )}

        {step === 1 && (
          <p className="fp-footer">
            Remember Password?{' '}
            <button
              className="fp-footer__link"
              type="button"
              onClick={() => navigate('/login')}
            >
              Login
            </button>
          </p>
        )}

        {step === 2 && (
          <p className="fp-footer">
            Didn't receive code?{' '}
            <button
              className="fp-footer__link"
              type="button"
              onClick={handleResend}
            >
              Resend
            </button>
          </p>
        )}
      </div>
    </div>
  );
}
