import { useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sprout,
  Truck,
  CheckCircle,
  ChevronLeft,
  Eye,
  EyeOff,
  MapPin,
  ArrowRight,
  Award,
} from 'lucide-react';
import { useAuth, type UserRole } from '@/hooks/useAuth';

const easeOut = [0.16, 1, 0.3, 1] as [number, number, number, number];

/* ------------------------------------------------------------------ */
/*  Cameroon Location Data                                             */
/* ------------------------------------------------------------------ */
interface LocationData {
  [region: string]: {
    [city: string]: string[];
  };
}

const cameroonLocations: LocationData = {
  'Centre': {
    'Yaound\u00e9': ['Bastos', 'Biyem-Assi', 'Ekounou', 'Essos', 'Mvan', 'Nkolbisson', 'Obili', 'Odza', 'Santa Barbara', 'Tsinga'],
    'Mbalmayo': ['Centre-ville', 'Nkazeng', 'Mendong'],
    'Ntui': ['Centre-ville', 'Gare'],
    'Nanga-Eboko': ['Centre-ville'],
    'Obala': ['Centre-ville', 'Zone industrielle'],
  },
  'Littoral': {
    'Douala': ['Akwa', 'Bonab\u00e9ri', 'Bonapriso', 'Deido', 'Kotto', 'Makepe', 'Ndokotti', 'New Bell', 'Pk 14', 'Yassa'],
    'Nkongsamba': ['Centre-ville', 'Zone industrielle'],
    '\u00c9d\u00e9a': ['Centre-ville', 'Gare'],
    'Loum': ['Centre-ville', 'March\u00e9'],
    'Manjo': ['Centre-ville'],
  },
  'Ouest': {
    'Bafoussam': ['Bamougoum', 'Djeleng', 'Famla', 'Toungang', 'Tribunal'],
    'Bafang': ['Centre-ville', 'March\u00e9'],
    'Foumban': ['Centre-ville', 'Palais'],
    'Dschang': ['Centre-ville', 'Maison des jeunes'],
    'Mbouda': ['Centre-ville', 'March\u00e9'],
    'Bana': ['Centre-ville'],
  },
  'Nord-Ouest': {
    'Bamenda': ['Azire', 'Bambili', 'City Chemist', 'Mile 2', 'Nkwen', 'Sonac'],
    'Kumbo': ['Centre-ville', 'March\u00e9'],
    'Ndop': ['Centre-ville'],
    'Wum': ['Centre-ville'],
    'Fundong': ['Centre-ville'],
  },
  'Sud-Ouest': {
    'Bu\u00e9a': ['Molyko', 'Sandpit', 'Clerks Quarter', 'Great Soppo'],
    'Limbe': ['Down Beach', 'Mile 1', 'Mile 4', 'Bimbia'],
    'Kumba': ['Centra l', 'Fiango', 'Mbonge Road'],
    'Mutengene': ['Centre-ville'],
    'Tiko': ['Centre-ville', 'Bwingwa'],
  },
  'Adamaoua': {
    'Ngaound\u00e9r\u00e9': ['Centre-ville', 'March\u00e9 central'],
    'Meiganga': ['Centre-ville'],
    'Tibati': ['Centre-ville'],
    'Banyo': ['Centre-ville'],
  },
  'Nord': {
    'Garoua': ['Chateau', 'Roumd\u00e9 Adjia', 'Yelwa', 'Barmari'],
    'Guider': ['Centre-ville'],
    'Pitoa': ['Centre-ville'],
    'Poli': ['Centre-ville'],
    'Rey Bouba': ['Centre-ville'],
  },
  'Extr\u00eame-Nord': {
    'Maroua': ['Domayo', 'Dougoi', 'P\u00e9tat\u00e9'],
    'Kouss\u00e9ri': ['Centre-ville', 'March\u00e9'],
    'Yagoua': ['Centre-ville', 'Port'],
    'Mora': ['Centre-ville'],
    'Ka\u00e9l\u00e9': ['Centre-ville'],
    'Mokolo': ['Centre-ville'],
  },
  'Est': {
    'Bertoua': ['Bastos', 'Dominda', 'Yad\u00e9m\u00e9'],
    'Batouri': ['Centre-ville'],
    'Abong-Mbang': ['Centre-ville'],
    'Yokadouma': ['Centre-ville'],
  },
  'Sud': {
    'Ebolowa': ['Centre-ville', 'Bisso', 'Meyo'],
    'Kribi': ['Agn\u00e9s', 'Londji', 'Boumny\u00e9bel'],
    'Sangm\u00e9lima': ['Centre-ville'],
    'Ambam': ['Centre-ville'],
  },
};

const regions = Object.keys(cameroonLocations);

/* ------------------------------------------------------------------ */
/*  Form Data Types                                                    */
/* ------------------------------------------------------------------ */
interface RegisterFormData {
  // Step 1
  role: UserRole | null;
  // Step 2
  fullName: string;
  companyName: string;
  email: string;
  phoneCode: string;
  phoneNumber: string;
  password: string;
  confirmPassword: string;
  region: string;
  city: string;
  quartier: string;
  // Step 3 - Producer
  productionTypes: string[];
  certifications: string[];
  productionCapacity: string;
  productionUnit: string;
  companyDescription: string;
  // Step 3 - Distributor
  activityType: string;
  distributionZones: string[];
  purchaseVolume: string;
  productPreferences: string[];
}

const initialFormData: RegisterFormData = {
  role: null,
  fullName: '',
  companyName: '',
  email: '',
  phoneCode: '+237',
  phoneNumber: '',
  password: '',
  confirmPassword: '',
  region: '',
  city: '',
  quartier: '',
  productionTypes: [],
  certifications: [],
  productionCapacity: '',
  productionUnit: 'tonnes/an',
  companyDescription: '',
  activityType: '',
  distributionZones: [],
  purchaseVolume: '',
  productPreferences: [],
};

const productionTypeOptions = [
  'C\u00e9r\u00e9ales',
  'Tubercules',
  'Caf\u00e9',
  'Cacao',
  'Fruits',
  'L\u00e9gumes',
  '\u00c9levage',
  'P\u00eache',
  'Miel',
  '\u00c9pices',
  'Palme',
  'Avocat',
  'Ananas',
  'Mangue',
  'Banane',
];

const certificationOptions = [
  { key: 'MINADER', label: 'MINADER' },
  { key: 'Bio/ECOCERT', label: 'Bio / ECOCERT' },
  { key: 'ISO 22000', label: 'ISO 22000' },
  { key: 'UTZ', label: 'UTZ' },
];

const activityTypeOptions = [
  'Grossiste',
  'Supermarch\u00e9',
  'Exportateur',
  'H\u00f4tel / Restaurant',
  'Revendeur',
  'Autre',
];

const distributorProductOptions = [
  'C\u00e9r\u00e9ales',
  'Tubercules',
  'Caf\u00e9',
  'Cacao',
  'Fruits',
  'L\u00e9gumes',
  '\u00c9levage',
  'P\u00eache',
  'Miel',
  'Palme',
  'Avocat',
  'Ananas',
];

/* ------------------------------------------------------------------ */
/*  Validation                                                         */
/* ------------------------------------------------------------------ */
interface FormErrors {
  [key: string]: string | undefined;
}

function validateStep2(data: RegisterFormData): FormErrors {
  const errors: FormErrors = {};
  if (!data.fullName.trim()) errors.fullName = 'Le nom complet est requis';
  if (!data.companyName.trim()) errors.companyName = 'Le nom de l\'entreprise est requis';
  if (!data.email.trim()) {
    errors.email = 'L\'email est requis';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Veuillez entrer un email valide';
  }
  if (!data.phoneNumber.trim()) errors.phoneNumber = 'Le num\u00e9ro de t\u00e9l\u00e9phone est requis';
  if (!data.password) {
    errors.password = 'Le mot de passe est requis';
  } else if (data.password.length < 8) {
    errors.password = 'Le mot de passe doit contenir au moins 8 caract\u00e8res';
  }
  if (data.password !== data.confirmPassword) {
    errors.confirmPassword = 'Les mots de passe ne correspondent pas';
  }
  if (!data.region) errors.region = 'La r\u00e9gion est requise';
  if (!data.city) errors.city = 'La ville est requise';
  if (!data.quartier) errors.quartier = 'Le quartier est requis';
  return errors;
}

function validateStep3Producer(data: RegisterFormData): FormErrors {
  const errors: FormErrors = {};
  if (data.productionTypes.length === 0) errors.productionTypes = 'S\u00e9lectionnez au moins un type de production';
  if (!data.productionCapacity) errors.productionCapacity = 'La capacit\u00e9 de production est requise';
  return errors;
}

function validateStep3Distributor(data: RegisterFormData): FormErrors {
  const errors: FormErrors = {};
  if (!data.activityType) errors.activityType = 'Le type d\'activit\u00e9 est requis';
  if (data.distributionZones.length === 0) errors.distributionZones = 'S\u00e9lectionnez au moins une zone';
  if (!data.purchaseVolume) errors.purchaseVolume = 'Le volume d\'achat est requis';
  return errors;
}

/* ------------------------------------------------------------------ */
/*  Password Strength                                                  */
/* ------------------------------------------------------------------ */
function getPasswordStrength(password: string): { label: string; color: string; width: number } {
  if (!password) return { label: '', color: 'bg-gray-200', width: 0 };
  let score = 0;
  if (password.length >= 8) score++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
  if (/\d/.test(password)) score++;
  if (/[^a-zA-Z0-9]/.test(password)) score++;

  if (score <= 1) return { label: 'Faible', color: 'bg-red', width: 25 };
  if (score === 2) return { label: 'Moyen', color: 'bg-orange', width: 50 };
  if (score === 3) return { label: 'Bon', color: 'bg-amber', width: 75 };
  return { label: 'Fort', color: 'bg-green-status', width: 100 };
}

/* ------------------------------------------------------------------ */
/*  Step 1 — Role Selection                                            */
/* ------------------------------------------------------------------ */
function Step1Role({
  data,
  onChange,
}: {
  data: RegisterFormData;
  onChange: (updates: Partial<RegisterFormData>) => void;
}) {
  return (
    <div>
      <h2 className="font-display font-semibold text-heading-md text-gray-900 mb-6">
        Je suis...
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Producer Card */}
        <motion.button
          type="button"
          onClick={() => onChange({ role: 'producer' })}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={`p-8 rounded-radius-xl border-2 text-left transition-all duration-200 ${
            data.role === 'producer'
              ? 'border-leaf shadow-[0_4px_16px_rgba(46,125,50,0.12)]'
              : 'border-gray-100 hover:border-gray-200 hover:bg-mint/30'
          }`}
        >
          <div className="w-14 h-14 rounded-radius-lg bg-mint flex items-center justify-center mb-4">
            <Sprout className="w-8 h-8 text-leaf" />
          </div>
          <h3 className="font-display font-semibold text-heading-md text-gray-900 mb-2">
            Producteur / Artisan
          </h3>
          <p className="text-body-sm text-gray-500">
            Vous vendez des produits agricoles ou transform\u00e9s
          </p>
        </motion.button>

        {/* Distributor Card */}
        <motion.button
          type="button"
          onClick={() => onChange({ role: 'distributor' })}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={`p-8 rounded-radius-xl border-2 text-left transition-all duration-200 ${
            data.role === 'distributor'
              ? 'border-leaf shadow-[0_4px_16px_rgba(46,125,50,0.12)]'
              : 'border-gray-100 hover:border-gray-200 hover:bg-trust-bg/50'
          }`}
        >
          <div className="w-14 h-14 rounded-radius-lg bg-trust-bg flex items-center justify-center mb-4">
            <Truck className="w-8 h-8 text-trust" />
          </div>
          <h3 className="font-display font-semibold text-heading-md text-gray-900 mb-2">
            Distributeur / Grossiste
          </h3>
          <p className="text-body-sm text-gray-500">
            Vous achetez en gros pour revendre
          </p>
        </motion.button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Step 2 — Account Info                                              */
/* ------------------------------------------------------------------ */
function Step2Account({
  data,
  onChange,
  errors,
  onClearError,
}: {
  data: RegisterFormData;
  onChange: (updates: Partial<RegisterFormData>) => void;
  errors: FormErrors;
  onClearError: (key: string) => void;
}) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const cities = data.region ? Object.keys(cameroonLocations[data.region] || {}) : [];
  const quartiers = data.city ? (cameroonLocations[data.region]?.[data.city] || []) : [];

  const handleRegionChange = (region: string) => {
    onChange({ region, city: '', quartier: '' });
  };

  const handleCityChange = (city: string) => {
    onChange({ city, quartier: '' });
  };

  const pwdStrength = getPasswordStrength(data.password);

  const inputBase =
    'w-full px-4 py-3 bg-cream border-[1.5px] rounded-radius-md text-body-md text-gray-900 placeholder:text-gray-300 focus:outline-none transition-all duration-200';
  const inputError = 'border-red focus:shadow-[0_0_0_3px_rgba(211,47,47,0.1)]';
  const inputOk = 'border-gray-100 focus:border-leaf focus:shadow-[0_0_0_3px_rgba(46,125,50,0.1)]';

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display font-semibold text-heading-md text-gray-900 mb-1">
          Informations du compte
        </h2>
        <p className="text-body-sm text-gray-500">
          Cr\u00e9ez vos identifiants de connexion
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Full Name */}
        <div>
          <label className="block text-body-sm font-semibold text-gray-700 mb-1.5">
            Nom complet <span className="text-red">*</span>
          </label>
          <input
            type="text"
            value={data.fullName}
            onChange={(e) => {
              onChange({ fullName: e.target.value });
              onClearError('fullName');
            }}
            placeholder="Jean Dupont"
            className={`${inputBase} ${errors.fullName ? inputError : inputOk}`}
          />
          {errors.fullName && (
            <p className="mt-1 text-body-sm text-red">{errors.fullName}</p>
          )}
        </div>

        {/* Company Name */}
        <div>
          <label className="block text-body-sm font-semibold text-gray-700 mb-1.5">
            Nom de l&apos;entreprise / coop\u00e9rative <span className="text-red">*</span>
          </label>
          <input
            type="text"
            value={data.companyName}
            onChange={(e) => {
              onChange({ companyName: e.target.value });
              onClearError('companyName');
            }}
            placeholder="Ma Coop\u00e9rative"
            className={`${inputBase} ${errors.companyName ? inputError : inputOk}`}
          />
          {errors.companyName && (
            <p className="mt-1 text-body-sm text-red">{errors.companyName}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Email */}
        <div>
          <label className="block text-body-sm font-semibold text-gray-700 mb-1.5">
            Email <span className="text-red">*</span>
          </label>
          <input
            type="email"
            value={data.email}
            onChange={(e) => {
              onChange({ email: e.target.value });
              onClearError('email');
            }}
            placeholder="votre@email.cm"
            className={`${inputBase} ${errors.email ? inputError : inputOk}`}
          />
          {errors.email && (
            <p className="mt-1 text-body-sm text-red">{errors.email}</p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label className="block text-body-sm font-semibold text-gray-700 mb-1.5">
            T\u00e9l\u00e9phone <span className="text-red">*</span>
          </label>
          <div className="flex gap-2">
            <select
              value={data.phoneCode}
              onChange={(e) => onChange({ phoneCode: e.target.value })}
              className="px-3 py-3 bg-cream border-[1.5px] border-gray-100 rounded-radius-md text-body-md text-gray-900 focus:outline-none focus:border-leaf shrink-0"
            >
              <option value="+237">+237</option>
            </select>
            <input
              type="tel"
              value={data.phoneNumber}
              onChange={(e) => {
                onChange({ phoneNumber: e.target.value });
                onClearError('phoneNumber');
              }}
              placeholder="6XX XXX XXX"
              className={`flex-1 ${inputBase} ${errors.phoneNumber ? inputError : inputOk}`}
            />
          </div>
          {errors.phoneNumber && (
            <p className="mt-1 text-body-sm text-red">{errors.phoneNumber}</p>
          )}
        </div>
      </div>

      {/* Password */}
      <div>
        <label className="block text-body-sm font-semibold text-gray-700 mb-1.5">
          Mot de passe <span className="text-red">*</span>
        </label>
        <div className="relative">
          <input
            type={showPassword ? 'text' : 'password'}
            value={data.password}
            onChange={(e) => {
              onChange({ password: e.target.value });
              onClearError('password');
            }}
            placeholder="\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"
            className={`w-full px-4 py-3 pr-12 bg-cream border-[1.5px] rounded-radius-md text-body-md text-gray-900 placeholder:text-gray-300 focus:outline-none transition-all duration-200 ${
              errors.password ? inputError : inputOk
            }`}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 hover:text-gray-500 transition-colors"
            tabIndex={-1}
          >
            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        </div>
        {errors.password && (
          <p className="mt-1 text-body-sm text-red">{errors.password}</p>
        )}
        {/* Password strength */}
        {data.password && (
          <div className="mt-2">
            <div className="flex items-center justify-between mb-1">
              <span className="text-body-sm text-gray-500">Force du mot de passe</span>
              <span className="text-body-sm font-medium" style={{ color: pwdStrength.color === 'bg-red' ? '#D32F2F' : pwdStrength.color === 'bg-orange' ? '#EF6C00' : pwdStrength.color === 'bg-amber' ? '#F9A825' : '#388E3C' }}>
                {pwdStrength.label}
              </span>
            </div>
            <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${pwdStrength.width}%` }}
                transition={{ duration: 0.3, ease: easeOut }}
                className={`h-full ${pwdStrength.color}`}
              />
            </div>
          </div>
        )}
      </div>

      {/* Confirm Password */}
      <div>
        <label className="block text-body-sm font-semibold text-gray-700 mb-1.5">
          Confirmer le mot de passe <span className="text-red">*</span>
        </label>
        <div className="relative">
          <input
            type={showConfirm ? 'text' : 'password'}
            value={data.confirmPassword}
            onChange={(e) => {
              onChange({ confirmPassword: e.target.value });
              onClearError('confirmPassword');
            }}
            placeholder="\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"
            className={`w-full px-4 py-3 pr-12 bg-cream border-[1.5px] rounded-radius-md text-body-md text-gray-900 placeholder:text-gray-300 focus:outline-none transition-all duration-200 ${
              errors.confirmPassword ? inputError : inputOk
            }`}
          />
          <button
            type="button"
            onClick={() => setShowConfirm(!showConfirm)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 hover:text-gray-500 transition-colors"
            tabIndex={-1}
          >
            {showConfirm ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        </div>
        {errors.confirmPassword && (
          <p className="mt-1 text-body-sm text-red">{errors.confirmPassword}</p>
        )}
      </div>

      {/* Location — Cascading Dropdowns */}
      <div className="border-t border-gray-100 pt-5">
        <div className="flex items-center gap-2 mb-4">
          <MapPin className="w-4 h-4 text-leaf" />
          <h3 className="text-body-sm font-semibold text-gray-700">
            Localisation au Cameroun
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Region */}
          <div>
            <label className="block text-body-sm font-semibold text-gray-700 mb-1.5">
              R\u00e9gion <span className="text-red">*</span>
            </label>
            <select
              value={data.region}
              onChange={(e) => {
                handleRegionChange(e.target.value);
                onClearError('region');
              }}
              className={`${inputBase} ${errors.region ? inputError : inputOk} appearance-none`}
            >
              <option value="">S\u00e9lectionner...</option>
              {regions.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
            {errors.region && (
              <p className="mt-1 text-body-sm text-red">{errors.region}</p>
            )}
          </div>

          {/* City */}
          <div>
            <label className="block text-body-sm font-semibold text-gray-700 mb-1.5">
              Ville <span className="text-red">*</span>
            </label>
            <select
              value={data.city}
              onChange={(e) => {
                handleCityChange(e.target.value);
                onClearError('city');
              }}
              disabled={!data.region}
              className={`${inputBase} ${errors.city ? inputError : inputOk} appearance-none disabled:opacity-50`}
            >
              <option value="">S\u00e9lectionner...</option>
              {cities.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            {errors.city && (
              <p className="mt-1 text-body-sm text-red">{errors.city}</p>
            )}
          </div>

          {/* Quartier */}
          <div>
            <label className="block text-body-sm font-semibold text-gray-700 mb-1.5">
              Quartier <span className="text-red">*</span>
            </label>
            <select
              value={data.quartier}
              onChange={(e) => {
                onChange({ quartier: e.target.value });
                onClearError('quartier');
              }}
              disabled={!data.city}
              className={`${inputBase} ${errors.quartier ? inputError : inputOk} appearance-none disabled:opacity-50`}
            >
              <option value="">S\u00e9lectionner...</option>
              {quartiers.map((q) => (
                <option key={q} value={q}>
                  {q}
                </option>
              ))}
            </select>
            {errors.quartier && (
              <p className="mt-1 text-body-sm text-red">{errors.quartier}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Step 3 — Producer Profile                                          */
/* ------------------------------------------------------------------ */
function Step3Producer({
  data,
  onChange,
  errors,
  onClearError,
}: {
  data: RegisterFormData;
  onChange: (updates: Partial<RegisterFormData>) => void;
  errors: FormErrors;
  onClearError: (key: string) => void;
}) {
  const toggleProductionType = (type: string) => {
    const updated = data.productionTypes.includes(type)
      ? data.productionTypes.filter((t) => t !== type)
      : [...data.productionTypes, type];
    onChange({ productionTypes: updated });
    onClearError('productionTypes');
  };

  const toggleCertification = (cert: string) => {
    const updated = data.certifications.includes(cert)
      ? data.certifications.filter((c) => c !== cert)
      : [...data.certifications, cert];
    onChange({ certifications: updated });
  };

  const inputBase =
    'w-full px-4 py-3 bg-cream border-[1.5px] rounded-radius-md text-body-md text-gray-900 placeholder:text-gray-300 focus:outline-none transition-all duration-200';
  const inputError = 'border-red focus:shadow-[0_0_0_3px_rgba(211,47,47,0.1)]';
  const inputOk = 'border-gray-100 focus:border-leaf focus:shadow-[0_0_0_3px_rgba(46,125,50,0.1)]';

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display font-semibold text-heading-md text-gray-900 mb-1">
          Profil Producteur
        </h2>
        <p className="text-body-sm text-gray-500">
          Dites-nous en plus sur votre activit\u00e9 agricole
        </p>
      </div>

      {/* Production Types */}
      <div>
        <label className="block text-body-sm font-semibold text-gray-700 mb-3">
          Types de production <span className="text-red">*</span>
        </label>
        <div className="flex flex-wrap gap-2">
          {productionTypeOptions.map((type) => {
            const selected = data.productionTypes.includes(type);
            return (
              <button
                key={type}
                type="button"
                onClick={() => toggleProductionType(type)}
                className={`px-4 py-2 rounded-radius-full text-body-sm font-medium transition-all duration-200 ${
                  selected
                    ? 'bg-leaf text-white'
                    : 'bg-gray-50 text-gray-500 hover:bg-mint hover:text-gray-700'
                }`}
              >
                {type}
              </button>
            );
          })}
        </div>
        {errors.productionTypes && (
          <p className="mt-1 text-body-sm text-red">{errors.productionTypes}</p>
        )}
      </div>

      {/* Certifications */}
      <div>
        <label className="block text-body-sm font-semibold text-gray-700 mb-3">
          Certifications
        </label>
        <div className="flex flex-wrap gap-3">
          {certificationOptions.map((cert) => {
            const selected = data.certifications.includes(cert.key);
            return (
              <label
                key={cert.key}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-radius-md border-[1.5px] cursor-pointer transition-all duration-200 ${
                  selected
                    ? 'border-leaf bg-mint'
                    : 'border-gray-100 bg-white hover:border-gray-200'
                }`}
              >
                <input
                  type="checkbox"
                  checked={selected}
                  onChange={() => toggleCertification(cert.key)}
                  className="w-4 h-4 rounded border-gray-300 text-leaf focus:ring-leaf accent-leaf"
                />
                <Award className={`w-4 h-4 ${selected ? 'text-leaf' : 'text-gray-300'}`} />
                <span className={`text-body-sm font-medium ${selected ? 'text-leaf' : 'text-gray-500'}`}>
                  {cert.label}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Production Capacity */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-body-sm font-semibold text-gray-700 mb-1.5">
            Capacit\u00e9 de production <span className="text-red">*</span>
          </label>
          <input
            type="number"
            value={data.productionCapacity}
            onChange={(e) => {
              onChange({ productionCapacity: e.target.value });
              onClearError('productionCapacity');
            }}
            placeholder="100"
            min="0"
            className={`${inputBase} ${errors.productionCapacity ? inputError : inputOk}`}
          />
          {errors.productionCapacity && (
            <p className="mt-1 text-body-sm text-red">{errors.productionCapacity}</p>
          )}
        </div>
        <div>
          <label className="block text-body-sm font-semibold text-gray-700 mb-1.5">
            Unit\u00e9
          </label>
          <select
            value={data.productionUnit}
            onChange={(e) => onChange({ productionUnit: e.target.value })}
            className={`${inputBase} ${inputOk} appearance-none`}
          >
            <option value="tonnes/an">tonnes/an</option>
            <option value="kg/an">kg/an</option>
            <option value="litres/an">litres/an</option>
            <option value="unit\u00e9s/an">unit\u00e9s/an</option>
          </select>
        </div>
      </div>

      {/* Company Description */}
      <div>
        <label className="block text-body-sm font-semibold text-gray-700 mb-1.5">
          Description de l&apos;entreprise
        </label>
        <textarea
          value={data.companyDescription}
          onChange={(e) => onChange({ companyDescription: e.target.value })}
          placeholder="D\u00e9crivez votre activit\u00e9 en quelques lignes..."
          maxLength={500}
          rows={3}
          className={`${inputBase} ${inputOk} resize-none`}
        />
        <p className="mt-1 text-body-sm text-gray-500 text-right">
          {data.companyDescription.length}/500
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Step 3 — Distributor Profile                                       */
/* ------------------------------------------------------------------ */
function Step3Distributor({
  data,
  onChange,
  errors,
  onClearError,
}: {
  data: RegisterFormData;
  onChange: (updates: Partial<RegisterFormData>) => void;
  errors: FormErrors;
  onClearError: (key: string) => void;
}) {
  const toggleZone = (zone: string) => {
    const updated = data.distributionZones.includes(zone)
      ? data.distributionZones.filter((z) => z !== zone)
      : [...data.distributionZones, zone];
    onChange({ distributionZones: updated });
    onClearError('distributionZones');
  };

  const toggleProduct = (product: string) => {
    const updated = data.productPreferences.includes(product)
      ? data.productPreferences.filter((p) => p !== product)
      : [...data.productPreferences, product];
    onChange({ productPreferences: updated });
  };

  const inputBase =
    'w-full px-4 py-3 bg-cream border-[1.5px] rounded-radius-md text-body-md text-gray-900 placeholder:text-gray-300 focus:outline-none transition-all duration-200';
  const inputError = 'border-red focus:shadow-[0_0_0_3px_rgba(211,47,47,0.1)]';
  const inputOk = 'border-gray-100 focus:border-leaf focus:shadow-[0_0_0_3px_rgba(46,125,50,0.1)]';

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display font-semibold text-heading-md text-gray-900 mb-1">
          Profil Distributeur
        </h2>
        <p className="text-body-sm text-gray-500">
          Dites-nous en plus sur votre activit\u00e9 de distribution
        </p>
      </div>

      {/* Activity Type */}
      <div>
        <label className="block text-body-sm font-semibold text-gray-700 mb-3">
          Type d&apos;activit\u00e9 <span className="text-red">*</span>
        </label>
        <div className="flex flex-wrap gap-2">
          {activityTypeOptions.map((type) => {
            const selected = data.activityType === type;
            return (
              <button
                key={type}
                type="button"
                onClick={() => {
                  onChange({ activityType: type });
                  onClearError('activityType');
                }}
                className={`px-4 py-2 rounded-radius-full text-body-sm font-medium transition-all duration-200 ${
                  selected
                    ? 'bg-leaf text-white'
                    : 'bg-gray-50 text-gray-500 hover:bg-mint hover:text-gray-700'
                }`}
              >
                {type}
              </button>
            );
          })}
        </div>
        {errors.activityType && (
          <p className="mt-1 text-body-sm text-red">{errors.activityType}</p>
        )}
      </div>

      {/* Distribution Zones */}
      <div>
        <label className="block text-body-sm font-semibold text-gray-700 mb-3">
          Zones de distribution <span className="text-red">*</span>
        </label>
        <div className="flex flex-wrap gap-2">
          {regions.map((zone) => {
            const selected = data.distributionZones.includes(zone);
            return (
              <button
                key={zone}
                type="button"
                onClick={() => toggleZone(zone)}
                className={`px-3 py-1.5 rounded-radius-md text-body-sm font-medium transition-all duration-200 ${
                  selected
                    ? 'bg-leaf text-white'
                    : 'bg-gray-50 text-gray-500 hover:bg-mint hover:text-gray-700'
                }`}
              >
                {zone}
              </button>
            );
          })}
        </div>
        {errors.distributionZones && (
          <p className="mt-1 text-body-sm text-red">{errors.distributionZones}</p>
        )}
      </div>

      {/* Purchase Volume */}
      <div>
        <label className="block text-body-sm font-semibold text-gray-700 mb-1.5">
          Volume d&apos;achat mensuel (FCFA) <span className="text-red">*</span>
        </label>
        <div className="relative">
          <input
            type="number"
            value={data.purchaseVolume}
            onChange={(e) => {
              onChange({ purchaseVolume: e.target.value });
              onClearError('purchaseVolume');
            }}
            placeholder="500000"
            min="0"
            className={`${inputBase} ${errors.purchaseVolume ? inputError : inputOk}`}
          />
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-body-sm text-gray-500">
            FCFA/mois
          </span>
        </div>
        {errors.purchaseVolume && (
          <p className="mt-1 text-body-sm text-red">{errors.purchaseVolume}</p>
        )}
      </div>

      {/* Product Preferences */}
      <div>
        <label className="block text-body-sm font-semibold text-gray-700 mb-3">
          Pr\u00e9f\u00e9rences produits
        </label>
        <div className="flex flex-wrap gap-2">
          {distributorProductOptions.map((product) => {
            const selected = data.productPreferences.includes(product);
            return (
              <button
                key={product}
                type="button"
                onClick={() => toggleProduct(product)}
                className={`px-3 py-1.5 rounded-radius-full text-body-sm font-medium transition-all duration-200 ${
                  selected
                    ? 'bg-leaf text-white'
                    : 'bg-gray-50 text-gray-500 hover:bg-mint hover:text-gray-700'
                }`}
              >
                {product}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Success Screen                                                     */
/* ------------------------------------------------------------------ */
function SuccessScreen({ role }: { role: UserRole }) {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: easeOut }}
      className="text-center py-8"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.4, ease: easeOut, delay: 0.1 }}
        className="w-20 h-20 mx-auto mb-6 rounded-full bg-mint flex items-center justify-center"
      >
        <CheckCircle className="w-10 h-10 text-green-status" />
      </motion.div>
      <h2 className="font-display font-bold text-heading-lg text-gray-900 mb-3">
        Bienvenue sur AgriLink Pro !
      </h2>
      <p className="text-body-md text-gray-500 mb-2 max-w-sm mx-auto">
        Votre compte est en cours de validation. Vous recevrez un email de confirmation.
      </p>
      <button
        onClick={() => {
          if (role === 'producer') navigate('/dashboard/producer');
          else if (role === 'distributor') navigate('/dashboard/distributor');
          else navigate('/');
        }}
        className="mt-8 px-8 py-3.5 text-body-md font-semibold text-white bg-leaf hover:bg-forest rounded-radius-md transition-all duration-200 hover:shadow-[0_4px_16px_rgba(27,94,32,0.25)] hover:scale-[1.02] active:scale-[0.98]"
      >
        Acc\u00e9der au tableau de bord
      </button>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Progress Dots                                                      */
/* ------------------------------------------------------------------ */
function ProgressDots({ step, total }: { step: number; total: number }) {
  return (
    <div className="flex items-center justify-center gap-2 mb-8">
      {Array.from({ length: total }, (_, i) => (
        <div
          key={i}
          className={`h-2 rounded-full transition-all duration-300 ${
            i + 1 === step
              ? 'w-8 bg-leaf'
              : i + 1 < step
                ? 'w-2 bg-leaf/60'
                : 'w-2 bg-gray-200'
          }`}
        />
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main Register Component                                            */
/* ------------------------------------------------------------------ */
export default function Register() {
  const { register } = useAuth();

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<RegisterFormData>({ ...initialFormData });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const updateForm = useCallback((updates: Partial<RegisterFormData>) => {
    setFormData((prev) => ({ ...prev, ...updates }));
  }, []);

  const clearError = useCallback((key: string) => {
    setErrors((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }, []);

  const handleNext = () => {
    if (step === 1) {
      if (!formData.role) {
        setShake(true);
        setTimeout(() => setShake(false), 400);
        return;
      }
      setStep(2);
    } else if (step === 2) {
      const errs = validateStep2(formData);
      if (Object.keys(errs).length > 0) {
        setErrors(errs);
        setShake(true);
        setTimeout(() => setShake(false), 400);
        return;
      }
      setErrors({});
      setStep(3);
    } else if (step === 3) {
      const errs =
        formData.role === 'producer'
          ? validateStep3Producer(formData)
          : validateStep3Distributor(formData);
      if (Object.keys(errs).length > 0) {
        setErrors(errs);
        setShake(true);
        setTimeout(() => setShake(false), 400);
        return;
      }
      handleSubmit();
    }
  };

  const handleSubmit = () => {
    setIsSubmitting(true);
    const result = register({
      name: formData.fullName,
      email: formData.email,
      role: formData.role!,
      company: formData.companyName,
      location: formData.city,
      region: formData.region,
      password: formData.password,
    });
    setIsSubmitting(false);
    if (result.success) {
      setSuccess(true);
    } else {
      setErrors({ general: result.error });
    }
  };

  const [shake, setShake] = useState(false);

  const canProceed =
    step === 1
      ? !!formData.role
      : step === 2
        ? true
        : true;

  const slideVariants = {
    enter: (direction: number) => ({ x: direction > 0 ? 40 : -40, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (direction: number) => ({ x: direction > 0 ? -40 : 40, opacity: 0 }),
  };

  if (success) {
    return <SuccessScreen role={formData.role!} />;
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, ease: easeOut }}
      className="w-full max-w-[560px] mx-auto"
    >
      {/* Header */}
      <div className="mb-6">
        <h1 className="font-display font-bold text-heading-xl text-gray-900 mb-2">
          Cr\u00e9er un compte
        </h1>
        <p className="text-body-md text-gray-500">
          Rejoignez le r\u00e9seau AgriLink Pro
        </p>
      </div>

      <ProgressDots step={step} total={3} />

      {errors.general && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 p-3 bg-red-light border border-red/20 rounded-radius-md text-body-sm text-red"
        >
          {errors.general}
        </motion.div>
      )}

      {/* Steps */}
      <motion.div
        animate={shake ? { x: [0, -8, 8, -8, 8, 0] } : { x: 0 }}
        transition={{ duration: 0.4 }}
      >
        <AnimatePresence mode="wait" custom={step}>
          {step === 1 && (
            <motion.div
              key="step1"
              custom={1}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3, ease: easeOut }}
            >
              <Step1Role data={formData} onChange={updateForm} />
            </motion.div>
          )}
          {step === 2 && (
            <motion.div
              key="step2"
              custom={1}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3, ease: easeOut }}
            >
              <Step2Account
                data={formData}
                onChange={updateForm}
                errors={errors}
                onClearError={clearError}
              />
            </motion.div>
          )}
          {step === 3 && formData.role === 'producer' && (
            <motion.div
              key="step3-producer"
              custom={1}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3, ease: easeOut }}
            >
              <Step3Producer
                data={formData}
                onChange={updateForm}
                errors={errors}
                onClearError={clearError}
              />
            </motion.div>
          )}
          {step === 3 && formData.role === 'distributor' && (
            <motion.div
              key="step3-distributor"
              custom={1}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3, ease: easeOut }}
            >
              <Step3Distributor
                data={formData}
                onChange={updateForm}
                errors={errors}
                onClearError={clearError}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100">
        {step > 1 ? (
          <button
            type="button"
            onClick={() => {
              setErrors({});
              setStep(step - 1);
            }}
            className="flex items-center gap-2 px-5 py-3 text-body-md font-medium text-gray-700 hover:text-leaf hover:bg-mint rounded-radius-md transition-all duration-200"
          >
            <ChevronLeft className="w-5 h-5" />
            Retour
          </button>
        ) : (
          <div />
        )}

        <button
          type="button"
          onClick={handleNext}
          disabled={!canProceed || isSubmitting}
          className="flex items-center gap-2 px-8 py-3 text-body-md font-semibold text-white bg-leaf hover:bg-forest rounded-radius-md transition-all duration-200 hover:shadow-[0_4px_16px_rgba(27,94,32,0.25)] hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
        >
          {isSubmitting ? (
            <>
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Finalisation...
            </>
          ) : step === 3 ? (
            <>
              Finaliser l&apos;inscription
              <CheckCircle className="w-5 h-5" />
            </>
          ) : (
            <>
              Continuer
              <ArrowRight className="w-5 h-5" />
            </>
          )}
        </button>
      </div>

      {/* Footer */}
      {step === 1 && (
        <div className="mt-8 text-center">
          <p className="text-body-md text-gray-500">
            D\u00e9j\u00e0 un compte ?{' '}
            <Link
              to="/login"
              className="font-semibold text-leaf hover:text-forest transition-colors inline-flex items-center gap-1"
            >
              Se connecter
              <ArrowRight className="w-4 h-4" />
            </Link>
          </p>
        </div>
      )}
    </motion.div>
  );
}
