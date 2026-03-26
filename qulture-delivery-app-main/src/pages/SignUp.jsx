import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Check } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getErrorMessage } from '../utils/helpers';
import './styles/SignUp.css';

const genderOptions = ['Male', 'Female', 'Other', 'Prefer not to say'];

const countryOptions = [
  'Thailand',
  'United States',
  'United Kingdom',
  'Australia',
  'Canada',
  'Japan',
  'South Korea',
  'Singapore',
  'Malaysia',
  'India',
  'Germany',
  'France',
];

export default function SignUp() {
  const navigate = useNavigate();
  const { signup, loginWithGoogle } = useAuth();
  const [name, setName] = useState('');
  const [birthday, setBirthday] = useState('');
  const [gender, setGender] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [country, setCountry] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [agreePDPA, setAgreePDPA] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignUp = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (!agreeTerms || !agreePDPA) {
      setError('Please agree to the Terms & Privacy and PDPA Policy');
      return;
    }

    setLoading(true);
    try {
      await signup({ name, email, password, birthday, gender, country });
      navigate('/verify-email', { state: { email } });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignUp = async () => {
    setError('');
    setLoading(true);
    try {
      await loginWithGoogle();
      navigate('/');
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-page">
      {/* Top Nav */}
      <nav className="signup-nav">
        <button
          className="signup-nav__back"
          type="button"
          aria-label="Back"
          onClick={() => navigate(-1)}
        >
          <ChevronLeft size={24} />
        </button>
      </nav>

      {/* Body */}
      <div className="signup-body">
        <h1 className="signup-title">Sign Up</h1>

        {error && <p className="signup-error">{error}</p>}

        <form className="signup-form" onSubmit={handleSignUp}>
          {/* Name */}
          <div className="signup-field">
            <label className="signup-label">
              Name<span className="signup-label__req">*</span>
            </label>
            <input
              className="signup-input"
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          {/* Birthday */}
          <div className="signup-field">
            <label className="signup-label">
              Birthday<span className="signup-label__req">*</span>
            </label>
            <input
              className="signup-input"
              type="date"
              placeholder="DD/MM/YYYY"
              value={birthday}
              onChange={(e) => setBirthday(e.target.value)}
              required
            />
          </div>

          {/* Gender */}
          <div className="signup-field">
            <label className="signup-label">
              Gender<span className="signup-label__req">*</span>
            </label>
            <select
              className={`signup-select${gender === '' ? ' signup-select--placeholder' : ''}`}
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              required
            >
              <option value="" disabled>
                Choose your Gender
              </option>
              {genderOptions.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>

          {/* Email */}
          <div className="signup-field">
            <label className="signup-label">
              Email<span className="signup-label__req">*</span>
            </label>
            <input
              className="signup-input"
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Password */}
          <div className="signup-field">
            <label className="signup-label">
              Password<span className="signup-label__req">*</span>
            </label>
            <input
              className="signup-input"
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* Confirm Password */}
          <div className="signup-field">
            <label className="signup-label">
              Confirm Password<span className="signup-label__req">*</span>
            </label>
            <input
              className="signup-input"
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>

          {/* Country */}
          <div className="signup-field">
            <label className="signup-label">
              Country<span className="signup-label__req">*</span>
            </label>
            <select
              className={`signup-select${country === '' ? ' signup-select--placeholder' : ''}`}
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              required
            >
              <option value="" disabled>
                Choose your country
              </option>
              {countryOptions.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {/* Checkboxes */}
          <div className="signup-checkboxes">
            <div
              className="signup-checkbox"
              onClick={() => setAgreeTerms((prev) => !prev)}
            >
              <span
                className={`signup-checkbox__box${agreeTerms ? ' signup-checkbox__box--checked' : ''}`}
              >
                {agreeTerms && <Check size={14} strokeWidth={3} />}
              </span>
              <span className="signup-checkbox__text">
                I agree to the{' '}
                <button
                  className="signup-checkbox__link"
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate('/terms-conditions');
                  }}
                >
                  Terms &amp; Privacy
                </button>
              </span>
            </div>

            <div
              className="signup-checkbox"
              onClick={() => setAgreePDPA((prev) => !prev)}
            >
              <span
                className={`signup-checkbox__box${agreePDPA ? ' signup-checkbox__box--checked' : ''}`}
              >
                {agreePDPA && <Check size={14} strokeWidth={3} />}
              </span>
              <span className="signup-checkbox__text">
                I consent to the{' '}
                <button
                  className="signup-checkbox__link"
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate('/privacy-policy');
                  }}
                >
                  PDPA Policy
                </button>
              </span>
            </div>
          </div>

          {/* Sign Up Button */}
          <button className="signup-btn" type="submit" disabled={loading}>
            {loading ? 'Creating account...' : 'Sign Up'}
          </button>
        </form>

        {/* Divider */}
        <div className="signup-divider">
          <span className="signup-divider__line" />
          <span className="signup-divider__text">or</span>
          <span className="signup-divider__line" />
        </div>

        {/* Continue with Google */}
        <button
          className="signup-google-btn"
          type="button"
          onClick={handleGoogleSignUp}
        >
          <svg
            className="signup-google-btn__icon"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
              fill="#4285F4"
            />
            <path
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              fill="#34A853"
            />
            <path
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              fill="#FBBC05"
            />
            <path
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              fill="#EA4335"
            />
          </svg>
          <span className="signup-google-btn__text">Continue with Google</span>
        </button>

        {/* Login Link */}
        <p className="signup-login">
          Already have account?{' '}
          <button
            className="signup-login__link"
            type="button"
            onClick={() => navigate('/login')}
          >
            Login
          </button>
        </p>
      </div>
    </div>
  );
}
