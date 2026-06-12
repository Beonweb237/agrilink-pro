import { useState } from 'react';
import { Link } from 'react-router';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, ArrowLeft, Mail, Shield } from 'lucide-react';

const easeOut = [0.16, 1, 0.3, 1] as [number, number, number, number];

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [countdown, setCountdown] = useState(60);
  const [errors, setErrors] = useState<{ email?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const newErrors: { email?: string } = {};
    if (!email.trim()) {
      newErrors.email = 'L\'email est requis';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Veuillez entrer un email valide';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setSent(true);
      setIsSubmitting(false);
      startCountdown();
    }, 800);
  };

  const startCountdown = () => {
    let count = 60;
    const timer = setInterval(() => {
      count--;
      setCountdown(count);
      if (count <= 0) {
        clearInterval(timer);
      }
    }, 1000);
  };

  const inputBase =
    'w-full px-4 py-3 bg-cream border-[1.5px] rounded-radius-md text-body-md text-gray-900 placeholder:text-gray-300 focus:outline-none transition-all duration-200';
  const inputError = 'border-red focus:shadow-[0_0_0_3px_rgba(211,47,47,0.1)]';
  const inputOk = 'border-gray-100 focus:border-leaf focus:shadow-[0_0_0_3px_rgba(46,125,50,0.1)]';

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, ease: easeOut }}
      className="w-full max-w-[480px] mx-auto"
    >
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-radius-lg bg-trust-bg flex items-center justify-center">
            <Shield className="w-5 h-5 text-trust" />
          </div>
          <h1 className="font-display font-bold text-heading-xl text-gray-900">
            R\u00e9initialiser le mot de passe
          </h1>
        </div>
        <p className="text-body-md text-gray-500">
          {!sent
            ? 'Entrez votre email. Nous vous enverrons un lien de r\u00e9initialisation.'
            : 'V\u00e9rifiez votre bo\u00eete de r\u00e9ception.'}
        </p>
      </div>

      <AnimatePresence mode="wait">
        {!sent ? (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3, ease: easeOut }}
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            <div>
              <label className="block text-body-sm font-semibold text-gray-700 mb-1.5">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors({});
                  }}
                  placeholder="votre@email.cm"
                  className={`${inputBase} pl-12 ${errors.email ? inputError : inputOk}`}
                />
              </div>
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

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 text-body-md font-semibold text-white bg-leaf hover:bg-forest rounded-radius-md transition-all duration-200 hover:shadow-[0_4px_16px_rgba(27,94,32,0.25)] hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Envoi en cours...
                </span>
              ) : (
                'Envoyer le lien'
              )}
            </button>

            <div className="text-center">
              <Link
                to="/login"
                className="inline-flex items-center gap-2 text-body-sm font-medium text-gray-500 hover:text-leaf transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Retour \u00e0 la connexion
              </Link>
            </div>
          </motion.form>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: easeOut }}
            className="text-center space-y-6"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.4, ease: easeOut, delay: 0.1 }}
              className="w-20 h-20 mx-auto rounded-full bg-mint flex items-center justify-center"
            >
              <CheckCircle className="w-10 h-10 text-green-status" />
            </motion.div>

            <div>
              <h2 className="font-display font-bold text-heading-lg text-gray-900 mb-2">
                Email envoy\u00e9 !
              </h2>
              <p className="text-body-md text-gray-500">
                Nous avons envoy\u00e9 un lien de r\u00e9initialisation \u00e0{' '}
                <span className="font-medium text-gray-700">{email}</span>
              </p>
            </div>

            <div className="p-4 bg-trust-bg rounded-radius-md max-w-sm mx-auto">
              <p className="text-body-sm text-trust">
                V\u00e9rifiez votre bo\u00eete de r\u00e9ception et suivez les instructions pour r\u00e9initialiser votre mot de passe.
              </p>
            </div>

            <div className="space-y-3">
              {countdown > 0 ? (
                <p className="text-body-sm text-gray-500">
                  Renvoyer dans{' '}
                  <span className="font-medium text-gray-700">{countdown}s</span>
                </p>
              ) : (
                <button
                  onClick={() => {
                    setSent(false);
                    setCountdown(60);
                  }}
                  className="text-body-sm font-medium text-trust hover:text-trust-dark transition-colors"
                >
                  Renvoyer l&apos;email
                </button>
              )}
            </div>

            <Link
              to="/login"
              className="inline-flex items-center gap-2 px-6 py-3 text-body-md font-medium text-leaf hover:bg-mint rounded-radius-md transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Retour \u00e0 la connexion
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
