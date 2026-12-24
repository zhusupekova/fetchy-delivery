import React, {useState} from 'react';
import {Eye, EyeOff, Truck, X} from 'lucide-react';
import {CurvedLavenderHeader, FetchyLogo} from './Illustrations';

export function SplashScreen() {
  return (
    <div className="h-full w-full bg-white flex flex-col items-center justify-center animate-fade-in">
      <FetchyLogo variant="light-bg" size="lg" />
    </div>
  );
}

export function WelcomeAuthScreen({
  onGoogle,
  onFacebook,
  onApple,
  onGoSignUp,
  onGoLogin,
}: {
  onGoogle: () => void;
  onFacebook: () => void;
  onApple: () => void;
  onGoSignUp: () => void;
  onGoLogin: () => void;
}) {
  const [showCourierSheet, setShowCourierSheet] = useState(false);

  return (
    <div className="h-full w-full bg-white flex flex-col justify-between overflow-y-auto no-scrollbar">
      <CurvedLavenderHeader heightClass="pt-14 pb-12" />

      <div className="px-7 flex flex-col items-center gap-3.5 my-auto py-4">
        <button
          type="button"
          onClick={onGoogle}
          className="w-full h-12 rounded-full border border-[#8B27C9] bg-white flex items-center justify-center gap-3 text-[15px] font-semibold text-gray-600 hover:bg-[#FAF5FF] transition-colors active:scale-[0.99]"
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0">
            <path
              fill="#EA4335"
              d="M12 5c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 1.09 14.97 0 12 0 7.31 0 3.26 2.69 1.29 6.61l3.67 2.85C5.83 6.84 8.66 5 12 5z"
            />
            <path
              fill="#4285F4"
              d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58l3.71 2.88c2.17-2 3.71-4.94 3.71-8.7z"
            />
            <path
              fill="#FBBC05"
              d="M4.96 14.54A7.12 7.12 0 0 1 4.58 12c0-.88.15-1.74.38-2.54L1.29 6.61A11.97 11.97 0 0 0 0 12c0 1.94.46 3.77 1.29 5.39l3.67-2.85z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.71-2.88c-1.08.72-2.45 1.16-4.22 1.16-3.34 0-6.17-1.84-7.04-4.46l-3.67 2.85C3.26 21.31 7.31 24 12 24z"
            />
          </svg>
          <span>Sign in with Google</span>
        </button>

        <button
          type="button"
          onClick={onFacebook}
          className="w-full h-12 rounded-full bg-[#1877F2] flex items-center justify-center gap-3 text-[15px] font-semibold text-white shadow-sm hover:bg-[#166FE5] transition-colors active:scale-[0.99]"
        >
          <span className="w-5 h-5 rounded-full bg-white text-[#1877F2] font-extrabold text-[15px] flex items-center justify-center leading-none">
            f
          </span>
          <span>Sign in with Facebook</span>
        </button>

        <button
          type="button"
          onClick={onApple}
          className="w-full h-12 rounded-full bg-black flex items-center justify-center gap-2.5 text-[15px] font-semibold text-white shadow-sm hover:bg-neutral-900 transition-colors active:scale-[0.99]"
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
            <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
          </svg>
          <span>Sign in with Apple</span>
        </button>
      </div>

      <div className="px-7 pb-6 flex flex-col items-center text-center gap-3">
        <button
          type="button"
          onClick={onGoSignUp}
          className="text-[15px] font-bold text-[#8B27C9] hover:underline py-1"
        >
          Sign Up
        </button>

        <p className="text-[14px] text-[#111111]">
          Have an account already?{' '}
          <button type="button" onClick={onGoLogin} className="font-bold text-[#8B27C9] hover:underline">
            Log in
          </button>
        </p>

        <button
          type="button"
          onClick={() => setShowCourierSheet(true)}
          className="text-[13px] text-gray-400 hover:text-gray-600 transition-colors pt-1"
        >
          Are you a courier?
        </button>

        <p className="text-[11px] text-gray-600 leading-relaxed pt-2 max-w-[260px]">
          By continuing, you agree to our{' '}
          <span className="underline">Terms and Conditions</span> and{' '}
          <span className="underline">Privacy Policy.</span>
        </p>
      </div>

      {showCourierSheet && (
        <div className="absolute inset-0 z-50 bg-black/45 flex items-end justify-center">
          <div className="w-full bg-white rounded-t-3xl p-6 shadow-xl">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-[#EAD8F6] text-[#8B27C9] flex items-center justify-center">
                  <Truck className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#111111]">Courier Portal</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowCourierSheet(false)}
                className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed mb-4">
              Fetchy Couriers manage live pickups and route deliveries using their assigned courier ID. Sign in with your registered email or apply at couriers@example.com.
            </p>
            <button
              type="button"
              onClick={() => {
                setShowCourierSheet(false);
                onGoLogin();
              }}
              className="w-full h-11 rounded-xl bg-[#8B27C9] text-white font-semibold text-sm"
            >
              Continue to Login
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export function SignUpScreen({
  onBack,
  onSignUp,
  onGoLogin,
}: {
  onBack: () => void;
  onSignUp: (name: string, email: string, password: string) => void;
  onGoLogin: () => void;
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || password.length < 8) {
      setError('Please enter your name, email, and a password of at least 8 characters.');
      return;
    }
    setError('');
    onSignUp(name.trim(), email.trim(), password);
  };

  return (
    <div className="h-full w-full bg-white flex flex-col overflow-y-auto no-scrollbar">
      <CurvedLavenderHeader title="Sign Up" onBack={onBack} heightClass="pt-10 pb-8" />

      <form onSubmit={handleSubmit} className="px-6 pt-5 pb-6 flex-1 flex flex-col justify-between">
        <div className="space-y-4">
          <div>
            <label className="block text-[13px] font-medium text-[#111111] mb-1.5">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Name"
              className="w-full h-12 px-4 rounded-xl border border-[#8B27C9] text-[15px] text-[#111111] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#8B27C9]/25"
            />
          </div>

          <div>
            <label className="block text-[13px] font-medium text-[#111111] mb-1.5">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="w-full h-12 px-4 rounded-xl border border-[#8B27C9] text-[15px] text-[#111111] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#8B27C9]/25"
            />
          </div>

          <div>
            <label className="block text-[13px] font-medium text-[#111111] mb-1.5">
              Password <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <input
                type={showPass ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="min. 8 characters"
                className="w-full h-12 pl-4 pr-11 rounded-xl border border-[#8B27C9] text-[15px] text-[#111111] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#8B27C9]/25"
              />
              <button
                type="button"
                onClick={() => setShowPass((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#C084FC] hover:text-[#8B27C9] p-1"
                aria-label="Toggle password visibility"
              >
                {showPass ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {error && <p className="text-xs text-red-500 font-medium">{error}</p>}

          <button
            type="submit"
            className="w-full h-12 mt-2 rounded-xl bg-[#8B27C9] text-white font-bold text-[15px] tracking-wide shadow-md shadow-[#8B27C9]/25 hover:bg-[#741DAD] transition-colors active:scale-[0.99]"
          >
            SIGN UP
          </button>
        </div>

        <p className="text-center text-[14px] text-[#111111] pt-6">
          Have an account already?{' '}
          <button type="button" onClick={onGoLogin} className="font-bold text-[#8B27C9] hover:underline">
            Log in
          </button>
        </p>
      </form>
    </div>
  );
}

export function LoginScreen({
  onBack,
  onLogin,
  onForgotPassword,
  onGoSignUp,
}: {
  onBack: () => void;
  onLogin: (email: string) => void;
  onForgotPassword: () => void;
  onGoSignUp: () => void;
}) {
  const [email, setEmail] = useState('demo@example.com');
  const [password, setPassword] = useState('••••••••••');
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(email.trim() || 'demo@example.com');
  };

  return (
    <div className="h-full w-full bg-white flex flex-col overflow-y-auto no-scrollbar">
      <CurvedLavenderHeader title="Login" onBack={onBack} heightClass="pt-10 pb-8" />

      <form onSubmit={handleSubmit} className="px-6 pt-5 pb-6 flex-1 flex flex-col justify-between">
        <div className="space-y-4">
          <div>
            <label className="block text-[13px] font-medium text-[#111111] mb-1.5">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="w-full h-12 px-4 rounded-xl border border-[#8B27C9] text-[15px] text-[#111111] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#8B27C9]/25"
            />
          </div>

          <div>
            <label className="block text-[13px] font-medium text-[#111111] mb-1.5">Password</label>
            <div className="relative">
              <input
                type={showPass ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="min. 8 characters"
                className="w-full h-12 pl-4 pr-11 rounded-xl border border-[#8B27C9] text-[15px] text-[#111111] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#8B27C9]/25"
              />
              <button
                type="button"
                onClick={() => setShowPass((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#C084FC] hover:text-[#8B27C9] p-1"
                aria-label="Toggle password visibility"
              >
                {showPass ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full h-12 mt-2 rounded-xl bg-[#8B27C9] text-white font-bold text-[15px] tracking-wide shadow-md shadow-[#8B27C9]/25 hover:bg-[#741DAD] transition-colors active:scale-[0.99]"
          >
            LOGIN
          </button>

          <div className="text-center pt-1">
            <button
              type="button"
              onClick={onForgotPassword}
              className="text-[14px] font-semibold text-[#8B27C9] hover:underline"
            >
              Forgot password?
            </button>
          </div>
        </div>

        <p className="text-center text-[14px] text-[#111111] pt-6">
          Don&apos;t have an account?{' '}
          <button type="button" onClick={onGoSignUp} className="font-bold text-[#8B27C9] hover:underline">
            Sign up
          </button>
        </p>
      </form>
    </div>
  );
}

export function ForgotPasswordScreen({
  onBackToLogin,
}: {
  onBackToLogin: () => void;
}) {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSent(true);
  };

  return (
    <div className="h-full w-full bg-white flex flex-col overflow-y-auto no-scrollbar">
      <CurvedLavenderHeader onBack={onBackToLogin} heightClass="pt-11 pb-10" />

      <div className="px-5 pt-2 pb-8 flex-1 flex items-start justify-center">
        <div className="w-full bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] border border-gray-100 p-6">
          <h2 className="text-[20px] font-bold text-[#111111] text-center">Forgot your password</h2>
          <p className="text-[13px] text-gray-600 mt-3 leading-relaxed">
            Please enter the email address you&apos;d like your password reset information sent to
          </p>

          {sent ? (
            <div className="mt-5 p-4 rounded-xl bg-[#F5EBFC] text-[#6B1D9E] text-sm font-medium text-center">
              Reset link sent to <span className="font-bold">{email}</span>. Check your inbox.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label className="block text-[13px] font-medium text-[#111111] mb-1.5">
                  Enter email address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  required
                  className="w-full h-12 px-4 rounded-xl border border-[#8B27C9] text-[15px] text-[#111111] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#8B27C9]/25"
                />
              </div>

              <button
                type="submit"
                className="w-full h-12 rounded-xl bg-[#8B27C9] text-white font-bold text-[14px] tracking-wide shadow-md shadow-[#8B27C9]/25 hover:bg-[#741DAD] transition-colors"
              >
                REQUEST RESET LINK
              </button>
            </form>
          )}

          <div className="text-center mt-5">
            <button
              type="button"
              onClick={onBackToLogin}
              className="text-[14px] font-bold text-[#8B27C9] hover:underline"
            >
              Back To Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
