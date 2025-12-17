import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import QRCode from 'react-qr-code';
import axios from 'axios';
import Input from '../components/Input';
import Button from '../components/Button';

/**
 * Login / Register Page
 *
 * Stores user data in MongoDB via backend:
 * - POST /api/auth/register
 * - POST /api/auth/login
 */
const Login = () => {
  const [mode, setMode] = useState('login'); // 'login' or 'register'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [qrValue, setQrValue] = useState('');

  // Prepare QR value with current origin so it works on your machine/network
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const origin = window.location.origin;
      setQrValue(`${origin}/login`);
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);

    try {
      if (mode === 'register') {
        const res = await axios.post('/api/auth/register', {
          name,
          email,
          password,
        });
        setMessage(`Welcome, ${res.data.data.name}! Your account has been created.`);
      } else {
        const res = await axios.post('/api/auth/login', {
          email,
          password,
        });
        setMessage(`Welcome back, ${res.data.data.name}!`);
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Something went wrong. Please try again.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section-spacing">
      <div className="container-luxury max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="glass rounded-xl p-8 shadow-luxury dark:shadow-dark-luxury grid gap-10 md:grid-cols-[minmax(0,2fr)_minmax(0,1.5fr)] items-start"
        >
          {/* Left: Email / Password login & register */}
          <div>
            <div className="flex items-center justify-between mb-8">
              <h1 className="text-3xl font-serif font-bold text-luxury-black dark:text-dark-neon-cyan">
                {mode === 'login' ? 'Login' : 'Create Account'}
              </h1>
              <div className="flex gap-2 text-xs uppercase tracking-wider">
                <button
                  type="button"
                  className={`px-3 py-1 rounded-full border text-xs ${
                    mode === 'login'
                      ? 'border-luxury-black dark:border-dark-neon-cyan text-luxury-black dark:text-dark-neon-cyan'
                      : 'border-transparent text-luxury-charcoal dark:text-dark-light-charcoal'
                  }`}
                  onClick={() => setMode('login')}
                >
                  Login
                </button>
                <button
                  type="button"
                  className={`px-3 py-1 rounded-full border text-xs ${
                    mode === 'register'
                      ? 'border-luxury-black dark:border-dark-neon-cyan text-luxury-black dark:text-dark-neon-cyan'
                      : 'border-transparent text-luxury-charcoal dark:text-dark-light-charcoal'
                  }`}
                  onClick={() => setMode('register')}
                >
                  Register
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {mode === 'register' && (
                <Input
                  label="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full"
                />
              )}

              <Input
                type="email"
                label="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full"
              />

              <Input
                type="password"
                label="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full"
              />

              <Button
                type="submit"
                variant="primary"
                magnetic
                className="w-full mt-4"
                disabled={loading}
              >
                {loading ? 'Please wait...' : mode === 'login' ? 'Login' : 'Create Account'}
              </Button>

              {error && (
                <p className="mt-4 text-sm text-red-500 dark:text-red-400 text-center">{error}</p>
              )}
              {message && (
                <p className="mt-4 text-sm text-emerald-600 dark:text-emerald-400 text-center">
                  {message}
                </p>
              )}
            </form>
          </div>

          {/* Right: QR login helper */}
          <div className="border border-luxury-grey dark:border-dark-medium-charcoal rounded-xl p-6 flex flex-col items-center justify-between gap-6">
            <div className="text-center space-y-2">
              <h2 className="text-lg font-serif font-semibold text-luxury-black dark:text-dark-neon-cyan">
                Login with QR
              </h2>
              <p className="text-xs text-luxury-charcoal dark:text-dark-light-charcoal max-w-xs">
                Scan this code with your phone to open the login page on your mobile browser. You can
                then log in using the same account details.
              </p>
            </div>

            <motion.div
              className="bg-luxury-white dark:bg-dark-deep-charcoal p-4 rounded-xl shadow-luxury dark:shadow-dark-luxury flex items-center justify-center"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
            >
              {qrValue && (
                <QRCode
                  value={qrValue}
                  size={160}
                  bgColor="transparent"
                  fgColor="#000000"
                  style={{ width: '160px', height: '160px' }}
                />
              )}
            </motion.div>

            <p className="text-[11px] text-luxury-medium-grey dark:text-dark-light-charcoal text-center">
              Tip: This is especially useful when your account is already saved on your phone and you
              want to continue browsing on desktop.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Login;


