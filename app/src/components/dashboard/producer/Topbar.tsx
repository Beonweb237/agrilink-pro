import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Bell,
  Globe,
  ChevronDown,
  User,
  MessageSquare,
  Settings,
  LogOut,
} from 'lucide-react';

interface TopbarProps {
  title: string;
  subtitle?: string;
  lang: 'fr' | 'en';
  onLangToggle: () => void;
  sidebarCollapsed: boolean;
}

export default function Topbar({ title, subtitle, lang, onLangToggle, sidebarCollapsed }: TopbarProps) {
  const [avatarOpen, setAvatarOpen] = useState(false);
  const [searchVal, setSearchVal] = useState('');

  const auth = JSON.parse(localStorage.getItem('agrilink_auth') || '{}');
  const user = auth.user || { name: 'Producteur', role: 'producer' };

  return (
    <header
      className="h-[64px] bg-white border-b border-gray-100 flex items-center justify-between px-6 fixed top-0 right-0 z-30 transition-all duration-300"
      style={{ left: sidebarCollapsed ? 72 : 260 }}
    >
      {/* Left: Title */}
      <div className="hidden sm:block">
        <h1 className="font-display font-semibold text-heading-lg text-gray-900">{title}</h1>
        {subtitle && <p className="text-body-sm text-gray-500">{subtitle}</p>}
      </div>

      {/* Center: Search */}
      <div className="flex-1 max-w-md mx-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
          <input
            type="text"
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
            placeholder={lang === 'fr' ? 'Rechercher...' : 'Search...'}
            className="w-full pl-10 pr-4 py-2 bg-cream border border-gray-100 rounded-radius-md text-body-sm focus:outline-none focus:border-leaf focus:ring-2 focus:ring-leaf/10 transition-all"
          />
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-2">
        {/* Notifications */}
        <button className="relative p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-50 rounded-radius-md transition-all">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red rounded-full" />
        </button>

        {/* Language toggle */}
        <button
          onClick={onLangToggle}
          className="flex items-center gap-1.5 px-3 py-2 text-gray-500 hover:text-gray-700 hover:bg-gray-50 rounded-radius-md transition-all"
        >
          <Globe className="w-4 h-4" />
          <span className="text-body-sm font-medium">{lang === 'fr' ? 'FR' : 'EN'}</span>
        </button>

        {/* Avatar dropdown */}
        <div className="relative">
          <button
            onClick={() => setAvatarOpen(!avatarOpen)}
            className="flex items-center gap-2 pl-2 pr-1 py-1.5 hover:bg-gray-50 rounded-radius-md transition-all"
          >
            <div className="w-8 h-8 rounded-full bg-forest flex items-center justify-center text-white text-body-sm font-semibold">
              {user.name?.charAt(0) || 'P'}
            </div>
            <ChevronDown className="w-4 h-4 text-gray-400" />
          </button>

          <AnimatePresence>
            {avatarOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setAvatarOpen(false)} />
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 top-full mt-2 w-56 bg-white rounded-radius-lg shadow-[0_8px_32px_rgba(0,0,0,0.12)] border border-gray-100 z-50 py-2"
                >
                  <div className="px-4 py-2 border-b border-gray-100">
                    <p className="text-body-sm font-semibold text-gray-900">{user.name}</p>
                    <p className="text-body-xs text-gray-500">{user.email || 'producteur@agrilink.cm'}</p>
                  </div>
                  <div className="py-1">
                    <button className="w-full flex items-center gap-3 px-4 py-2 text-body-sm text-gray-700 hover:bg-mint transition-colors">
                      <User className="w-4 h-4" />
                      {lang === 'fr' ? 'Mon profil' : 'My profile'}
                    </button>
                    <button className="w-full flex items-center gap-3 px-4 py-2 text-body-sm text-gray-700 hover:bg-mint transition-colors">
                      <MessageSquare className="w-4 h-4" />
                      {lang === 'fr' ? 'Messages' : 'Messages'}
                    </button>
                    <button className="w-full flex items-center gap-3 px-4 py-2 text-body-sm text-gray-700 hover:bg-mint transition-colors">
                      <Settings className="w-4 h-4" />
                      {lang === 'fr' ? 'Paramètres' : 'Settings'}
                    </button>
                  </div>
                  <div className="border-t border-gray-100 py-1">
                    <button className="w-full flex items-center gap-3 px-4 py-2 text-body-sm text-red hover:bg-red-light transition-colors">
                      <LogOut className="w-4 h-4" />
                      {lang === 'fr' ? 'Déconnexion' : 'Logout'}
                    </button>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
