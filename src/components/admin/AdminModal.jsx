import { useState, useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { auth } from '../../firebase';
import { signInWithEmailAndPassword, sendPasswordResetEmail } from 'firebase/auth';
import ThemeTab from './ThemeTab';
import TextTab from './TextTab';
import BannersTab from './BannersTab';
import CoursesTab from './CoursesTab';
import FacultyTab from './FacultyTab';
import LeadsTab from './LeadsTab';
import BackupTab from './BackupTab';
import {
  X,
  Palette,
  Image as ImageIcon,
  Sliders,
  BookOpen,
  Users,
  Download,
  Type,
  Lock,
  Unlock,
  Eye,
  EyeOff,
  LogOut,
  UserCheck
} from 'lucide-react';

const LOGIN_ERRORS = {
  'auth/invalid-credential': 'Invalid email or password. Please check your credentials.',
  'auth/wrong-password': 'Invalid email or password. Please check your credentials.',
  'auth/user-not-found': 'Invalid email or password. Please check your credentials.',
  'auth/invalid-email': 'Please enter a valid email address.',
  'auth/too-many-requests': 'Too many failed attempts. Please try again after a few minutes.',
  'auth/network-request-failed': 'No internet connection. Please check your network and try again.',
  'auth/user-disabled': 'This account has been disabled.',
  // Setup problems in the Firebase project (not the teacher's password)
  'auth/api-key-not-valid.-please-pass-a-valid-api-key.': 'Website setup error: the Firebase apiKey in src/firebase.js is wrong. Copy the config again from Firebase Console → Project settings → Your apps.',
  'auth/invalid-api-key': 'Website setup error: the Firebase apiKey in src/firebase.js is wrong. Copy the config again from Firebase Console → Project settings → Your apps.',
  'auth/operation-not-allowed': 'Email/Password login is turned off. Enable it in Firebase Console → Authentication → Sign-in method.',
  'auth/configuration-not-found': 'Firebase Authentication is not set up yet. Open Firebase Console → Authentication → Get started, then enable Email/Password.',
  'auth/unauthorized-domain': 'This website address is not allowed. Add it in Firebase Console → Authentication → Settings → Authorized domains.'
};

// Unknown errors show their code so the real reason is visible instead of a vague message
const loginErrorMessage = (err) =>
  LOGIN_ERRORS[err?.code] || `Login failed (${err?.code || err?.message || 'unknown error'}).`;

export default function AdminModal() {
  const {
    banners,
    courses,
    faculty,
    leads,
    isAdminLoggedIn,
    currentUser,
    logoutAdmin,
    setIsAdminModalOpen
  } = useApp();

  const [activeTab, setActiveTab] = useState('theme');
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [loginInfo, setLoginInfo] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const dialogRef = useRef(null);

  const close = () => setIsAdminModalOpen(false);

  // Lock background scroll and close on Escape
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    dialogRef.current?.focus();
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    setLoginInfo('');
    if (!auth) {
      setLoginError('Login service is not available.');
      return;
    }
    setIsLoggingIn(true);
    try {
      // onAuthStateChanged in AppContext switches the panel to the logged-in view
      await signInWithEmailAndPassword(auth, emailInput.trim(), passwordInput);
      setPasswordInput('');
    } catch (err) {
      console.error('Firebase Auth Login Error:', err);
      setLoginError(loginErrorMessage(err));
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleForgotPassword = async () => {
    setLoginError('');
    setLoginInfo('');
    const email = emailInput.trim();
    if (!email) {
      setLoginError('Enter your admin email above first, then click "Forgot password".');
      return;
    }
    try {
      await sendPasswordResetEmail(auth, email);
    } catch (err) {
      // "user not found" is hidden on purpose; every other error (network, setup) is shown
      if (err.code !== 'auth/user-not-found') {
        setLoginError(loginErrorMessage(err));
        return;
      }
    }
    // Same message either way, so the form does not reveal which emails are registered
    setLoginInfo('If this email is registered, a password reset link has been sent to it.');
  };

  const tabs = [
    { id: 'theme', label: '1-Click Colors', icon: Palette },
    { id: 'text', label: 'Logo & Text', icon: Type },
    { id: 'banners', label: 'Manage Banners', icon: ImageIcon, badge: banners.length },
    { id: 'courses', label: 'Courses & Batches', icon: BookOpen, badge: courses.length },
    { id: 'faculty', label: 'Director & Teachers', icon: UserCheck, badge: faculty.length },
    { id: 'leads', label: 'Admission Enquiries', icon: Users, badge: leads.length, highlight: leads.some(l => (l.status || 'New') === 'New') },
    { id: 'backup', label: 'Backup & Cloud', icon: Download }
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/70 backdrop-blur-sm"
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="admin-modal-title"
        className="bg-white w-full max-w-5xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[94vh] outline-none animate-fadeIn"
      >

        {/* Top bar */}
        <div className="px-4 sm:px-6 py-4 bg-slate-900 text-white flex items-center justify-between gap-3 border-b border-slate-800">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center flex-shrink-0">
              <Sliders className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 id="admin-modal-title" className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                Teacher Admin Portal
                <span className={`text-[10px] uppercase font-extrabold px-2 py-0.5 rounded-full border ${isAdminLoggedIn
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                  : 'bg-rose-500/20 text-rose-300 border-rose-500/30'}`}
                >
                  {isAdminLoggedIn ? 'Active' : 'Locked'}
                </span>
              </h2>
              <p className="text-xs text-slate-400 truncate">
                {isAdminLoggedIn && currentUser?.email
                  ? `Logged in as ${currentUser.email}`
                  : 'Manage website colors, logo, text, banners & batches'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            {isAdminLoggedIn && (
              <button
                onClick={logoutAdmin}
                className="text-xs text-slate-300 hover:text-rose-400 transition-colors flex items-center gap-1 cursor-pointer px-2 py-1.5"
                title="Logout"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            )}
            <button
              onClick={close}
              className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Close admin panel"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {!isAdminLoggedIn ? (
          // Outer box scrolls; auto margins centre the form without cutting off its top on short screens
          <div className="flex-1 min-h-0 overflow-y-auto flex flex-col">
          <div className="p-6 sm:p-10 text-center w-full max-w-md mx-auto my-auto space-y-6">
            <div className="w-16 h-16 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center mx-auto shadow-inner">
              <Lock className="w-8 h-8" />
            </div>

            <div>
              <h3 className="text-2xl font-extrabold text-slate-900">Teacher / Admin Access</h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Login with your admin email and password to customize colors, logo, banners, courses and view enquiries.
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4 text-left">
              <label className="block">
                <span className="block text-xs font-bold text-slate-700 mb-1">Email</span>
                <input
                  type="email"
                  required
                  placeholder="Enter email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  autoComplete="username"
                />
              </label>

              <label className="block">
                <span className="block text-xs font-bold text-slate-700 mb-1">Password</span>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder="Enter password"
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    className="w-full pl-4 pr-11 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(s => !s)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-700 cursor-pointer"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </label>

              {loginError && <p className="text-xs text-rose-600 font-semibold" role="alert">{loginError}</p>}
              {loginInfo && <p className="text-xs text-emerald-700 font-semibold" role="status">{loginInfo}</p>}

              <button
                type="submit"
                disabled={isLoggingIn}
                className="w-full py-3.5 px-6 rounded-xl font-bold text-sm text-slate-950 bg-amber-400 hover:bg-amber-300 shadow-md transition-all cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Unlock className="w-4 h-4" />
                <span>{isLoggingIn ? 'Verifying...' : 'Login'}</span>
              </button>

              <button
                type="button"
                onClick={handleForgotPassword}
                className="w-full text-xs text-slate-500 hover:text-slate-800 underline cursor-pointer"
              >
                Forgot password?
              </button>
            </form>
          </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col md:flex-row overflow-hidden min-h-0">

            {/* Sidebar */}
            <nav className="w-full md:w-60 bg-slate-50 border-b md:border-b-0 md:border-r border-slate-200 p-3 sm:p-4 flex md:flex-col gap-1.5 overflow-x-auto flex-shrink-0" aria-label="Admin sections">
              {tabs.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex items-center justify-between gap-2 px-3.5 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap flex-shrink-0 ${isActive
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-700 hover:bg-slate-200/70'
                      }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="w-4 h-4 flex-shrink-0" />
                      <span>{item.label}</span>
                    </span>
                    {item.badge !== undefined && (
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${isActive
                        ? 'bg-white/20 text-white'
                        : item.highlight ? 'bg-amber-400 text-slate-950' : 'bg-slate-200 text-slate-700'
                        }`}>
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Tab content */}
            <div className="flex-1 p-5 sm:p-8 overflow-y-auto bg-white min-h-0">
              {activeTab === 'theme' && <ThemeTab />}
              {activeTab === 'text' && <TextTab />}
              {activeTab === 'banners' && <BannersTab />}
              {activeTab === 'courses' && <CoursesTab />}
              {activeTab === 'faculty' && <FacultyTab />}
              {activeTab === 'leads' && <LeadsTab />}
              {activeTab === 'backup' && <BackupTab />}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
