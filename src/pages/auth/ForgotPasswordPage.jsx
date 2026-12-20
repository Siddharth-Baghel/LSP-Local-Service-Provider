import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowLeft } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { FormField, inputClassName } from '../../components/common/FormField';
import { validateEmail } from '../../utils/formatters';

export function ForgotPasswordPage() {
  const { resetPassword } = useAuth();
  const [step, setStep] = useState(1); // 1: request email, 2: set new password, 3: done
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const handleRequest = (e) => {
    e.preventDefault();
    setError('');
    if (!validateEmail(email)) {
      setError('Enter a valid email address.');
      return;
    }
    setStep(2);
  };

  const handleReset = (e) => {
    e.preventDefault();
    setError('');
    if (newPassword.length < 6) {
      setError('New password must be at least 6 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    const res = resetPassword(email, newPassword);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    setStep(3);
  };

  return (
    <div className="bg-white border border-[#E4E7EC] rounded-2xl p-6 sm:p-8 shadow-card space-y-5">
      {step === 1 && (
        <>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#0F172A]">Forgot password?</h1>
            <p className="text-sm text-[#64748B] mt-1">
              Enter your registered email address to reset your password in demo mode.
            </p>
          </div>
          <form onSubmit={handleRequest} className="space-y-4" noValidate>
            {error && <p className="text-xs text-[#991B1B] bg-[#FEF2F2] border border-[#FECACA] p-3 rounded-lg">{error}</p>}
            <FormField label="Email Address" required htmlFor="fp-email">
              <input
                id="fp-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="aarav@skillora.in"
                className={inputClassName(Boolean(error))}
              />
            </FormField>
            <button
              type="submit"
              className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#1A2250] hover:bg-[#252E68] rounded-xl transition-colors"
            >
              Continue to Reset
            </button>
          </form>
        </>
      )}

      {step === 2 && (
        <>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#0F172A]">Set a new password</h1>
            <p className="text-sm text-[#64748B] mt-1">
              Updating password for <strong className="text-[#0F172A]">{email}</strong>
            </p>
          </div>
          <form onSubmit={handleReset} className="space-y-4" noValidate>
            {error && <p className="text-xs text-[#991B1B] bg-[#FEF2F2] border border-[#FECACA] p-3 rounded-lg">{error}</p>}
            <FormField label="New Password" required htmlFor="rp-new">
              <input
                id="rp-new"
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Minimum 6 characters"
                className={inputClassName(Boolean(error))}
              />
            </FormField>
            <FormField label="Confirm Password" required htmlFor="rp-confirm">
              <input
                id="rp-confirm"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter new password"
                className={inputClassName(Boolean(error))}
              />
            </FormField>
            <button
              type="submit"
              className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#1A2250] hover:bg-[#252E68] rounded-xl transition-colors"
            >
              Save New Password
            </button>
          </form>
        </>
      )}

      {step === 3 && (
        <div className="text-center py-4 space-y-4">
          <div className="w-12 h-12 mx-auto rounded-full bg-[#F0FDFA] text-[#0F766E] flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-[#0F172A]">Password updated</h1>
            <p className="text-sm text-[#64748B] mt-1">
              You can now sign in with your new password.
            </p>
          </div>
          <Link
            to="/login"
            className="inline-block px-5 py-2.5 text-sm font-semibold text-white bg-[#1A2250] rounded-xl"
          >
            Back to Login
          </Link>
        </div>
      )}

      {step < 3 && (
        <Link
          to="/login"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#64748B] hover:text-[#0F172A]"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to login
        </Link>
      )}
    </div>
  );
}
