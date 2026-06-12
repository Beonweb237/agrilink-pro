import { useState } from 'react';
import { Link, useLocation } from 'react-router';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  MessageCircle,
  BarChart3,
  Wallet,
  MapPin,
  Settings,
  ChevronLeft,
  ChevronRight,
  Leaf,
  LogOut,
} from 'lucide-react';

const navItems = [
  { icon: LayoutDashboard, label: 'Vue d\'ensemble', labelEn: 'Overview', href: '/dashboard/producer' },
  { icon: Package, label: 'Mes produits', labelEn: 'Products', href: '/dashboard/producer?tab=products' },
  { icon: ShoppingCart, label: 'Commandes', labelEn: 'Orders', href: '/dashboard/producer?tab=orders' },
  { icon: MessageCircle, label: 'Messages', labelEn: 'Messages', href: '/messages' },
  { icon: BarChart3, label: 'Statistiques', labelEn: 'Analytics', href: '/dashboard/producer?tab=analytics' },
  { icon: Wallet, label: 'Portefeuille', labelEn: 'Wallet', href: '/wallet' },
  { icon: MapPin, label: 'Ma localisation', labelEn: 'Location', href: '/dashboard/producer?tab=location' },
  { icon: Settings, label: 'Paramètres', labelEn: 'Settings', href: '/dashboard/producer?tab=settings' },
];

interface SidebarProps {
  lang: 'fr' | 'en';
  activeTab: string;
  onTabChange: (tab: string) => void;
  isCollapsed: boolean;
  onCollapseChange: (v: boolean) => void;
}

export default function Sidebar({ lang, activeTab, onTabChange, isCollapsed, onCollapseChange }: SidebarProps) {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const getItemActive = (item: typeof navItems[0]) => {
    if (item.href === '/messages' || item.href === '/wallet') return location.pathname === item.href;
    if (item.href === '/dashboard/producer' && activeTab === 'overview') return true;
    if (item.href.includes('tab=products') && activeTab === 'products') return true;
    if (item.href.includes('tab=orders') && activeTab === 'orders') return true;
    if (item.href.includes('tab=analytics') && activeTab === 'analytics') return true;
    if (item.href.includes('tab=location') && activeTab === 'location') return true;
    if (item.href.includes('tab=settings') && activeTab === 'settings') return true;
    return false;
  };

  const handleClick = (item: typeof navItems[0]) => {
    if (item.href === '/messages' || item.href === '/wallet') return;
    if (item.href === '/dashboard/producer') onTabChange('overview');
    if (item.href.includes('tab=products')) onTabChange('products');
    if (item.href.includes('tab=orders')) onTabChange('orders');
    if (item.href.includes('tab=analytics')) onTabChange('analytics');
    if (item.href.includes('tab=location')) onTabChange('location');
    if (item.href.includes('tab=settings')) onTabChange('settings');
    setMobileOpen(false);
  };

  const sidebarContent = (
    <>
      {/* Logo */}
      <div className="h-[72px] flex items-center gap-3 px-4 border-b border-white/10 shrink-0">
        <Leaf className="w-8 h-8 text-sage shrink-0" />
        <AnimatePresence>
          {!isCollapsed && (
            <motion.span
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 'auto' }}
              exit={{ opacity: 0, width: 0 }}
              className="font-display font-bold text-lg text-white whitespace-nowrap overflow-hidden"
            >
              AgriLink Pro
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = getItemActive(item);
          return (
            <Link
              key={item.label}
              to={item.href}
              onClick={() => handleClick(item)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-radius-md transition-all duration-200 group relative ${
                isActive
                  ? 'bg-leaf/30 text-white'
                  : 'text-white/60 hover:text-white/90 hover:bg-leaf/10'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-6 bg-sage rounded-r-full"
                />
              )}
              <Icon className="w-5 h-5 shrink-0" />
              <AnimatePresence>
                {!isCollapsed && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-body-sm font-medium whitespace-nowrap overflow-hidden"
                  >
                    {lang === 'fr' ? item.label : item.labelEn}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>
          );
        })}
      </nav>

      {/* Bottom section */}
      <div className="p-3 border-t border-white/10 shrink-0">
        <button className="flex items-center gap-3 px-3 py-2.5 text-white/60 hover:text-white/90 hover:bg-leaf/10 rounded-radius-md transition-all w-full">
          <LogOut className="w-5 h-5 shrink-0" />
          <AnimatePresence>
            {!isCollapsed && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-body-sm font-medium whitespace-nowrap overflow-hidden"
              >
                {lang === 'fr' ? 'Déconnexion' : 'Logout'}
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </>
  );

  return (
    <>
      {/* Mobile hamburger overlay */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="lg:hidden fixed top-4 left-4 z-[60] p-2 bg-forest text-white rounded-radius-md shadow-lg"
      >
        {mobileOpen ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
      </button>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lg:hidden fixed inset-0 z-[55] bg-black/50"
            onClick={() => setMobileOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.aside
            initial={{ x: -260 }}
            animate={{ x: 0 }}
            exit={{ x: -260 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
            className="lg:hidden fixed left-0 top-0 bottom-0 w-[260px] bg-forest z-[56] flex flex-col"
          >
            {sidebarContent}
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Desktop sidebar */}
      <motion.aside
        animate={{ width: isCollapsed ? 72 : 260 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
        className="hidden lg:flex fixed left-0 top-0 bottom-0 bg-forest flex-col z-40"
      >
        {sidebarContent}

        {/* Collapse toggle */}
        <button
          onClick={() => onCollapseChange(!isCollapsed)}
          className="absolute -right-3 top-20 w-6 h-6 bg-forest border border-white/20 rounded-full flex items-center justify-center text-white/70 hover:text-white shadow-md"
        >
          {isCollapsed ? <ChevronRight className="w-3 h-3" /> : <ChevronLeft className="w-3 h-3" />}
        </button>
      </motion.aside>
    </>
  );
}
