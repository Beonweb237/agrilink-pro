import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  User,
  Bell,
  Shield,
  CreditCard,
  Save,
} from 'lucide-react';

interface SettingsTabProps {
  lang: 'fr' | 'en';
}

export default function SettingsTab({ lang }: SettingsTabProps) {
  const t = (fr: string, en: string) => lang === 'fr' ? fr : en;
  const [activeSection, setActiveSection] = useState('profile');

  const sections = [
    { key: 'profile', icon: User, label: t('Profil', 'Profile'), labelEn: 'Profile' },
    { key: 'notifications', icon: Bell, label: t('Notifications', 'Notifications'), labelEn: 'Notifications' },
    { key: 'security', icon: Shield, label: t('Sécurité', 'Security'), labelEn: 'Security' },
    { key: 'payment', icon: CreditCard, label: t('Paiement', 'Payment'), labelEn: 'Payment' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display font-bold text-heading-xl text-gray-900">{t('Paramètres', 'Settings')}</h2>
        <p className="text-body-sm text-gray-500 mt-1">{t('Gérez votre compte et préférences', 'Manage your account and preferences')}</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar */}
        <div className="lg:w-64 shrink-0">
          <div className="bg-white rounded-radius-lg border border-gray-100 overflow-hidden">
            {sections.map(s => {
              const Icon = s.icon;
              return (
                <button
                  key={s.key}
                  onClick={() => setActiveSection(s.key)}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-all ${
                    activeSection === s.key
                      ? 'bg-mint text-leaf border-l-3 border-leaf'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-body-sm font-medium">{lang === 'fr' ? s.label : s.labelEn}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Content */}
        <motion.div
          key={activeSection}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex-1 bg-white rounded-radius-lg border border-gray-100 p-6"
        >
          {activeSection === 'profile' && (
            <div className="space-y-4">
              <h3 className="font-display font-semibold text-heading-md text-gray-900">{t('Informations du profil', 'Profile Information')}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-body-sm font-semibold text-gray-700 mb-1.5">{t('Nom', 'Name')}</label>
                  <input type="text" defaultValue="Coopérative Café du Haut-Penja" className="w-full px-4 py-2.5 bg-cream border border-gray-100 rounded-radius-md text-body-sm focus:outline-none focus:border-leaf" />
                </div>
                <div>
                  <label className="block text-body-sm font-semibold text-gray-700 mb-1.5">Email</label>
                  <input type="email" defaultValue="contact@penja-cafe.cm" className="w-full px-4 py-2.5 bg-cream border border-gray-100 rounded-radius-md text-body-sm focus:outline-none focus:border-leaf" />
                </div>
                <div>
                  <label className="block text-body-sm font-semibold text-gray-700 mb-1.5">{t('Téléphone', 'Phone')}</label>
                  <input type="tel" defaultValue="+237 677 123 456" className="w-full px-4 py-2.5 bg-cream border border-gray-100 rounded-radius-md text-body-sm focus:outline-none focus:border-leaf" />
                </div>
                <div>
                  <label className="block text-body-sm font-semibold text-gray-700 mb-1.5">{t('Site web', 'Website')}</label>
                  <input type="url" defaultValue="https://penja-cafe.cm" className="w-full px-4 py-2.5 bg-cream border border-gray-100 rounded-radius-md text-body-sm focus:outline-none focus:border-leaf" />
                </div>
              </div>
              <div>
                <label className="block text-body-sm font-semibold text-gray-700 mb-1.5">{t('Description', 'Description')}</label>
                <textarea defaultValue="Coopérative de 85 producteurs spécialisée dans le café arabica de haute altitude." rows={3} className="w-full px-4 py-2.5 bg-cream border border-gray-100 rounded-radius-md text-body-sm focus:outline-none focus:border-leaf resize-none" />
              </div>
            </div>
          )}

          {activeSection === 'notifications' && (
            <div className="space-y-4">
              <h3 className="font-display font-semibold text-heading-md text-gray-900">{t('Préférences de notification', 'Notification Preferences')}</h3>
              {[
                { key: 'new_order', label: t('Nouvelle commande', 'New order'), desc: t('Recevoir une notification lors d\'une nouvelle commande', 'Get notified on new orders') },
                { key: 'message', label: t('Nouveau message', 'New message'), desc: t('Recevoir une notification lors d\'un nouveau message', 'Get notified on new messages') },
                { key: 'payment', label: t('Paiement reçu', 'Payment received'), desc: t('Recevoir une notification lors d\'un paiement', 'Get notified on payments') },
                { key: 'stock', label: t('Alerte stock', 'Stock alert'), desc: t('Recevoir une alerte quand le stock est bas', 'Get alerted when stock is low') },
              ].map(item => (
                <div key={item.key} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
                  <div>
                    <p className="text-body-sm font-medium text-gray-900">{item.label}</p>
                    <p className="text-body-xs text-gray-500">{item.desc}</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultChecked className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-leaf" />
                  </label>
                </div>
              ))}
            </div>
          )}

          {activeSection === 'security' && (
            <div className="space-y-4">
              <h3 className="font-display font-semibold text-heading-md text-gray-900">{t('Sécurité', 'Security')}</h3>
              <div>
                <label className="block text-body-sm font-semibold text-gray-700 mb-1.5">{t('Mot de passe actuel', 'Current password')}</label>
                <input type="password" className="w-full px-4 py-2.5 bg-cream border border-gray-100 rounded-radius-md text-body-sm focus:outline-none focus:border-leaf" />
              </div>
              <div>
                <label className="block text-body-sm font-semibold text-gray-700 mb-1.5">{t('Nouveau mot de passe', 'New password')}</label>
                <input type="password" className="w-full px-4 py-2.5 bg-cream border border-gray-100 rounded-radius-md text-body-sm focus:outline-none focus:border-leaf" />
              </div>
              <div>
                <label className="block text-body-sm font-semibold text-gray-700 mb-1.5">{t('Confirmer le mot de passe', 'Confirm password')}</label>
                <input type="password" className="w-full px-4 py-2.5 bg-cream border border-gray-100 rounded-radius-md text-body-sm focus:outline-none focus:border-leaf" />
              </div>
              <div className="pt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" defaultChecked className="w-4 h-4 text-leaf border-gray-300 rounded focus:ring-leaf" />
                  <span className="text-body-sm text-gray-700">{t('Activer l\'authentification à deux facteurs', 'Enable two-factor authentication')}</span>
                </label>
              </div>
            </div>
          )}

          {activeSection === 'payment' && (
            <div className="space-y-4">
              <h3 className="font-display font-semibold text-heading-md text-gray-900">{t('Méthodes de paiement', 'Payment Methods')}</h3>
              <div className="p-4 bg-mint/30 rounded-radius-md border border-leaf/20">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-leaf flex items-center justify-center">
                    <CreditCard className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-body-sm font-medium text-gray-900">Mobile Money</p>
                    <p className="text-body-xs text-gray-500">+237 677 123 456</p>
                  </div>
                  <span className="ml-auto px-2.5 py-0.5 bg-leaf text-white text-label rounded-radius-sm">{t('Par défaut', 'Default')}</span>
                </div>
              </div>
              <button className="w-full py-3 border-2 border-dashed border-gray-200 rounded-radius-md text-body-sm text-gray-500 hover:border-leaf hover:text-leaf transition-all">
                + {t('Ajouter une méthode de paiement', 'Add a payment method')}
              </button>
            </div>
          )}

          <div className="mt-6 pt-4 border-t border-gray-100">
            <button className="inline-flex items-center gap-2 px-5 py-2.5 bg-leaf text-white font-semibold rounded-radius-md hover:bg-forest transition-all">
              <Save className="w-4 h-4" />
              {t('Enregistrer', 'Save')}
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
