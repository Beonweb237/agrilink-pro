import { useState, useCallback } from 'react';
import { useNavigate, Link } from 'react-router';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Eye,
  EyeOff,
  CheckCircle,
  Sprout,
  Truck,
  ShieldCheck,
  LogIn,
  ArrowRight,
} from 'lucide-react';
import { useAuth, type UserRole } from '@/hooks/useAuth';

const easeOut = [0.16, 1, 0.3, 1] as [number, number, number, number];

interface FormErrors {
  email?: string;
  password?: string;
  general?: string;
}

const roleTabs: { key: UserRole; label: string }[] = [
  { key: 'producer', label: 'Producteur' },
  { key: 'distributor', label: 'Distributeur' },
  { key: 'admin', label: 'Administrateur' },
];

const quickLoginUsers = [
  {
    role: 'producer' as UserRole,
    name: 'Coop. du Haut-Nkam',
    label: 'Se connecter en tant que Producteur A',
    email: 'coop.chn@email.cm',
    password: 'demo123',
    icon: Sprout,
    color: 'text-leaf',
    bg: 'bg-mint',
  },
  {
    role: 'distributor' as UserRole,
    name: 'Cameroun Distribution',
    label: 'Se connecter en tant que Distributeur B',
    email: 'cds.douala@email.cm',
    password: 'demo123',
    icon: Truck,
    color: 'text-trust',
    bg: 'bg-trust-bg',
  },
  {
    role: 'admin' as UserRole,
    name: 'Administrateur',
    label: "Se connecter en tant qu'Admin",
    email: 'admin@agrilink.pro',
    password: 'admin123',
    icon: ShieldCheck,
    color: 'text-purple',
    bg: 'bg-[#F3E5F5]',
  },
];

/* ------------------------------------------------------------------ */
/*  Forgot Password Modal                                              */
/* ------------------------------------------------------------------ */
function ForgotPasswordModal({ onClose }: { onClose: () => void }) {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [countdown, setCountdown] = useState(60);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSent(true);
  };

  // Countdown timer
  useState(() => {
    if (!sent) return;
    const timer = setInterval(() => {
      setCountdown((c) => {
        if (c <= 1) {
          clearInterval(timer);
          return 0;
        }
        return c - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ duration: 0.2, ease: easeOut }}
        className="bg-white rounded-radius-xl p-8 max-w-md w-full shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="font-display font-bold text-heading-lg text-gray-900 mb-2">
          R\u00e9initialiser le mot de passe
        </h2>
        <p className="text-body-md text-gray-500 mb-6">
          Entrez votre email. Nous vous enverrons un lien de r\u00e9initialisation.
        </p>

        <AnimatePresence mode="wait">
          {!sent ? (
            <motion.form
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onSubmit={handleSubmit}
              className="space-y-4"
            >
              <div>
                <label className="block text-body-sm font-semibold text-gray-700 mb-1.5">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="votre@email.cm"
                  className="w-full px-4 py-3 bg-cream border-[1.5px] border-gray-100 rounded-radius-md text-body-md text-gray-900 placeholder:text-gray-300 focus:outline-none focus:border-leaf focus:shadow-[0_0_0_3px_rgba(46,125,50,0.1)] transition-all duration-200"
                  required
                />
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 px-5 py-3 text-body-md font-medium text-leaf bg-transparent hover:bg-mint rounded-radius-md transition-colors duration-200"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="flex-1 px-5 py-3 text-body-md font-semibold text-white bg-leaf hover:bg-forest rounded-radius-md transition-all duration-200 hover:shadow-[0_4px_16px_rgba(27,94,32,0.25)] hover:scale-[1.02] active:scale-[0.98]"
                >
                  Envoyer le lien
                </button>
              </div>
            </motion.form>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: easeOut }}
              className="text-center py-4"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-mint flex items-center justify-center">
                <CheckCircle className="w-8 h-8 text-green-status" />
              </div>
              <p className="text-body-md text-gray-700 mb-4">
                Email envoy\u00e9 ! V\u00e9rifiez votre bo\u00eete de r\u00e9ception.
              </p>
              {countdown > 0 ? (
                <p className="text-body-sm text-gray-500">
                  Renvoyer dans {countdown}s
                </p>
              ) : (
                <button
                  onClick={() => {
                    setSent(false);
                    setCountdown(60);
                  }}
                  className="text-body-sm font-medium text-trust hover:text-trust-dark transition-colors"
                >
                  Renvoyer l\'email
                </button>
              )}
              <button
                onClick={onClose}
                className="block mx-auto mt-4 px-5 py-2 text-body-sm font-medium text-leaf hover:bg-mint rounded-radius-md transition-colors"
              >
                Fermer
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Login Page                                                         */
/* ------------------------------------------------------------------ */
export default function Login() {
  const navigate = useNavigate();
  const { login, quickLogin } = useAuth();

  const [activeRole, setActiveRole] = useState<UserRole>('producer');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showForgot, setShowForgot] = useState(false);
  const [shakeForm, setShakeForm] = useState(false);

  const validate = useCallback((): boolean => {
    const newErrors: FormErrors = {};
    if (!email.trim()) {
      newErrors.email = 'L\'email est requis';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Veuillez entrer un email valide';
    }
    if (!password) {
      newErrors.password = 'Le mot de passe est requis';
    } else if (password.length < 6) {
      newErrors.password = 'Le mot de passe doit contenir au moins 6 caract\u00e8res';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [email, password]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      // Shake animation
      setShakeForm(true);
      setTimeout(() => setShakeForm(false), 400);
      return;
    }
    setIsSubmitting(true);
    const result = login(email, password);
    setIsSubmitting(false);
    if (!result.success) {
      setErrors({ general: result.error });
      setShakeForm(true);
      setTimeout(() => setShakeForm(false), 400);
    } else {
      // Redirect based on the logged-in user's role
      const stored = localStorage.getItem('agrilink_auth');
      if (stored) {
        const parsed = JSON.parse(stored);
        const role = parsed.role as UserRole;
        switch (role) {
          case 'producer':
            navigate('/dashboard/producer');
            break;
          case 'distributor':
            navigate('/dashboard/distributor');
            break;
          case 'admin':
            navigate('/dashboard/admin');
            break;
          default:
            navigate('/');
        }
      }
    }
  };

  const handleQuickLogin = (role: UserRole) => {
    quickLogin(role);
    switch (role) {
      case 'producer':
        navigate('/dashboard/producer');
        break;
      case 'distributor':
        navigate('/dashboard/distributor');
        break;
      case 'admin':
        navigate('/dashboard/admin');
        break;
    }
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, ease: easeOut }}
        className="w-full max-w-[480px] mx-auto"
      >
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-display font-bold text-heading-xl text-gray-900 mb-2">
            Connexion
          </h1>
          <p className="text-body-md text-gray-500">
            Acc\u00e9dez \u00e0 votre espace
          </p>
        </div>

        {/* Role Tabs */}
        <div className="flex p-1 bg-gray-50 rounded-radius-md mb-6">
          {roleTabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => {
                setActiveRole(tab.key);
                setErrors({});
              }}
              className={`flex-1 py-2.5 px-3 text-body-sm font-semibold rounded-radius-sm transition-all duration-200 ${
                activeRole === tab.key
                  ? 'bg-leaf text-white shadow-sm'
                  : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Form */}
        <motion.form
          animate={shakeForm ? { x: [0, -8, 8, -8, 8, 0] } : { x: 0 }}
          transition={{ duration: 0.4 }}
          onSubmit={handleSubmit}
          className="space-y-5"
          noValidate
        >
          {errors.general && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3 bg-red-light border border-red/20 rounded-radius-md text-body-sm text-red"
            >
              {errors.general}
            </motion.div>
          )}

          {/* Email */}
          <div>
            <label className="block text-body-sm font-semibold text-gray-700 mb-1.5">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email || errors.general) {
                  setErrors((prev) => ({ ...prev, email: undefined, general: undefined }));
                }
              }}
              placeholder="votre@email.cm"
              className={`w-full px-4 py-3 bg-cream border-[1.5px] rounded-radius-md text-body-md text-gray-900 placeholder:text-gray-300 focus:outline-none transition-all duration-200 ${
                errors.email
                  ? 'border-red focus:shadow-[0_0_0_3px_rgba(211,47,47,0.1)]'
                  : 'border-gray-100 focus:border-leaf focus:shadow-[0_0_0_3px_rgba(46,125,50,0.1)]'
              }`}
            />
            <AnimatePresence>
              {errors.email && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-1 text-body-sm text-red"
                >
                  {errors.email}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Password */}
          <div>
            <label className="block text-body-sm font-semibold text-gray-700 mb-1.5">
              Mot de passe
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password || errors.general) {
                    setErrors((prev) => ({ ...prev, password: undefined, general: undefined }));
                  }
                }}
                placeholder="\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"
                className={`w-full px-4 py-3 pr-12 bg-cream border-[1.5px] rounded-radius-md text-body-md text-gray-900 placeholder:text-gray-300 focus:outline-none transition-all duration-200 ${
                  errors.password
                    ? 'border-red focus:shadow-[0_0_0_3px_rgba(211,47,47,0.1)]'
                    : 'border-gray-100 focus:border-leaf focus:shadow-[0_0_0_3px_rgba(46,125,50,0.1)]'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 hover:text-gray-500 transition-colors"
                tabIndex={-1}
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            </div>
            <AnimatePresence>
              {errors.password && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-1 text-body-sm text-red"
                >
                  {errors.password}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Remember me */}
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded border-gray-300 text-leaf focus:ring-leaf accent-leaf"
              />
              <span className="text-body-sm text-gray-500">
                Se souvenir de moi
              </span>
            </label>
            <button
              type="button"
              onClick={() => setShowForgot(true)}
              className="text-body-sm font-medium text-trust hover:text-trust-dark transition-colors"
            >
              Mot de passe oubli\u00e9 ?
            </button>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 text-body-md font-semibold text-white bg-leaf hover:bg-forest rounded-radius-md transition-all duration-200 hover:shadow-[0_4px_16px_rgba(27,94,32,0.25)] hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            {isSubmitting ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Connexion...
              </span>
            ) : (
              'Se connecter'
            )}
          </button>
        </motion.form>

        {/* Quick Login Section */}
        <div className="mt-8">
          <div className="flex items-center gap-3 mb-5">
            <div className="flex-1 h-px bg-gray-100" />
            <span className="text-body-sm text-gray-500 whitespace-nowrap">
              Acc\u00e8s rapide (profils de test)
            </span>
            <div className="flex-1 h-px bg-gray-100" />
          </div>

          <div className="space-y-3">
            {quickLoginUsers.map((u) => {
              const Icon = u.icon;
              return (
                <motion.button
                  key={u.role}
                  type="button"
                  onClick={() => handleQuickLogin(u.role)}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center gap-3 p-3 bg-gray-50 hover:bg-mint rounded-radius-md transition-colors duration-200 text-left"
                >
                  <div
                    className={`w-10 h-10 rounded-full ${u.bg} flex items-center justify-center shrink-0`}
                  >
                    <Icon className={`w-5 h-5 ${u.color}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-body-sm font-semibold text-gray-700 truncate">
                      {u.name}
                    </p>
                    <p className="text-body-sm text-gray-500 truncate">
                      {u.label}
                    </p>
                  </div>
                  <LogIn className="w-4 h-4 text-gray-300" />
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center">
          <p className="text-body-md text-gray-500">
            Pas encore de compte ?{' '}
            <Link
              to="/register"
              className="font-semibold text-leaf hover:text-forest transition-colors inline-flex items-center gap-1"
            >
              S&apos;inscrire
              <ArrowRight className="w-4 h-4" />
            </Link>
          </p>
        </div>
      </motion.div>

      {/* Forgot Password Modal */}
      <AnimatePresence>
        {showForgot && <ForgotPasswordModal onClose={() => setShowForgot(false)} />}
      </AnimatePresence>
    </>
  );
}
