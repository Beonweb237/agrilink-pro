import { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Search,
  Map,
  ShoppingCart,
  Heart,
  MessageCircle,
  BarChart3,
  Wallet,
  Settings,
  Users,
  ClipboardCheck,
  Flag,
  CreditCard,
  Bell,
  Menu,
  X,
  ChevronDown,
  Leaf,
  SearchIcon,
  Languages,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface NavItem {
  icon: React.ElementType;
  label: string;
  href: string;
}

const distributorNavItems: NavItem[] = [
  { icon: LayoutDashboard, label: 'Tableau de bord', href: '/dashboard/distributor' },
  { icon: Search, label: 'Recherche', href: '/marketplace' },
  { icon: Map, label: 'Carte des producteurs', href: '/dashboard/distributor' },
  { icon: ShoppingCart, label: 'Mes commandes', href: '/orders' },
  { icon: Heart, label: 'Favoris', href: '/dashboard/distributor' },
  { icon: MessageCircle, label: 'Messages', href: '/messages' },
  { icon: BarChart3, label: 'Analytics', href: '/dashboard/distributor' },
  { icon: Wallet, label: 'Portefeuille', href: '/wallet' },
  { icon: Settings, label: 'Paramètres', href: '#' },
];

const adminNavItems: NavItem[] = [
  { icon: LayoutDashboard, label: 'Vue d\'ensemble', href: '/dashboard/admin' },
  { icon: Users, label: 'Utilisateurs', href: '/dashboard/admin' },
  { icon: ClipboardCheck, label: 'Validation', href: '/dashboard/admin' },
  { icon: Flag, label: 'Modération', href: '/dashboard/admin' },
  { icon: BarChart3, label: 'Analytics', href: '/dashboard/admin' },
  { icon: CreditCard, label: 'Finances', href: '/dashboard/admin' },
  { icon: Settings, label: 'Configuration', href: '/dashboard/admin' },
  { icon: Bell, label: 'Notifications', href: '/dashboard/admin' },
];

interface DashboardShellProps {
  role: 'distributor' | 'admin';
  activeTab: string;
  onTabChange: (tab: string) => void;
  tabs: { id: string; label: string; icon: React.ElementType }[];
  children: React.ReactNode;
  pageTitle: string;
}

export default function DashboardShell({
  role,
  activeTab,
  onTabChange,
  tabs,
  children,
  pageTitle,
}: DashboardShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const location = useLocation();

  const navItems = role === 'distributor' ? distributorNavItems : adminNavItems;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  return (
    <div className="min-h-[100dvh] flex bg-[#FAFAF5]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-[260px] fixed left-0 top-0 bottom-0 bg-[#1B5E20] z-40">
        {/* Logo */}
        <div className="h-[72px] flex items-center px-6 border-b border-white/10">
          <Link to="/" className="flex items-center gap-2">
            <Leaf className="w-7 h-7 text-[#81C784]" />
            <span className="font-display font-bold text-lg text-white">AgriLink Pro</span>
          </Link>
        </div>

        {/* Nav Items */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive =
              location.pathname === item.href ||
              (item.href === '/dashboard/distributor' && location.pathname.startsWith('/dashboard/distributor')) ||
              (item.href === '/dashboard/admin' && location.pathname.startsWith('/dashboard/admin'));
            return (
              <Link
                key={item.label}
                to={item.href}
                className={cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-[10px] text-sm font-medium transition-all duration-200',
                  isActive
                    ? 'bg-[#2E7D32]/30 text-white border-l-[3px] border-[#2E7D32]'
                    : 'text-white/60 hover:text-white/90 hover:bg-[#2E7D32]/10'
                )}
              >
                <item.icon className="w-5 h-5 shrink-0" />
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Bottom User Card */}
        <div className="p-3 border-t border-white/10">
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-[10px] bg-white/5">
            <div className="w-9 h-9 rounded-full bg-[#81C784] flex items-center justify-center text-[#1B5E20] font-bold text-sm">
              {role === 'admin' ? 'AD' : 'DI'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">
                {role === 'admin' ? 'Admin' : 'Distributeur'}
              </p>
              <p className="text-xs text-white/50 truncate">En ligne</p>
            </div>
            <ChevronDown className="w-4 h-4 text-white/40" />
          </div>
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-50 lg:hidden"
              onClick={() => setSidebarOpen(false)}
            />
            <motion.aside
              initial={{ x: -260 }}
              animate={{ x: 0 }}
              exit={{ x: -260 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
              className="fixed left-0 top-0 bottom-0 w-[260px] bg-[#1B5E20] z-50 lg:hidden flex flex-col"
            >
              <div className="h-[72px] flex items-center justify-between px-6 border-b border-white/10">
                <Link to="/" className="flex items-center gap-2" onClick={() => setSidebarOpen(false)}>
                  <Leaf className="w-7 h-7 text-[#81C784]" />
                  <span className="font-display font-bold text-lg text-white">AgriLink Pro</span>
                </Link>
                <button onClick={() => setSidebarOpen(false)} className="text-white/60">
                  <X className="w-6 h-6" />
                </button>
              </div>
              <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
                {navItems.map((item) => (
                  <Link
                    key={item.label}
                    to={item.href}
                    onClick={() => setSidebarOpen(false)}
                    className={cn(
                      'flex items-center gap-3 px-3 py-2.5 rounded-[10px] text-sm font-medium transition-all duration-200',
                      location.pathname === item.href
                        ? 'bg-[#2E7D32]/30 text-white border-l-[3px] border-[#2E7D32]'
                        : 'text-white/60 hover:text-white/90 hover:bg-[#2E7D32]/10'
                    )}
                  >
                    <item.icon className="w-5 h-5 shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                ))}
              </nav>
              <div className="p-3 border-t border-white/10">
                <div className="flex items-center gap-3 px-3 py-2.5 rounded-[10px] bg-white/5">
                  <div className="w-9 h-9 rounded-full bg-[#81C784] flex items-center justify-center text-[#1B5E20] font-bold text-sm">
                    {role === 'admin' ? 'AD' : 'DI'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white truncate">
                      {role === 'admin' ? 'Admin' : 'Distributeur'}
                    </p>
                    <p className="text-xs text-white/50 truncate">En ligne</p>
                  </div>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="flex-1 lg:ml-[260px] min-w-0">
        {/* Topbar */}
        <header
          className={cn(
            'h-16 bg-white border-b border-[#EEEEEA] flex items-center justify-between px-4 sm:px-6 lg:px-8 sticky top-0 z-30 transition-shadow duration-200',
            scrolled && 'shadow-sm'
          )}
        >
          {/* Left: Hamburger + Title */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 -ml-2 text-[#42423A] hover:bg-[#F5F5F0] rounded-lg"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="font-display font-semibold text-xl text-[#1A1A14] truncate">{pageTitle}</h1>
          </div>

          {/* Center: Search */}
          <div className="hidden md:flex flex-1 max-w-md mx-6">
            <div className="relative w-full">
              <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#BDBDB5]" />
              <input
                type="text"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                placeholder="Rechercher..."
                className="w-full pl-10 pr-4 py-2 bg-[#FAFAF5] border border-[#EEEEEA] rounded-[10px] text-sm text-[#42423A] placeholder:text-[#BDBDB5] focus:outline-none focus:border-[#2E7D32] focus:ring-2 focus:ring-[#2E7D32]/10 transition-all"
              />
            </div>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button className="relative p-2 text-[#75756B] hover:bg-[#F5F5F0] rounded-lg transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#D32F2F] rounded-full" />
            </button>
            <button className="hidden sm:flex items-center gap-1.5 p-2 text-[#75756B] hover:bg-[#F5F5F0] rounded-lg transition-colors">
              <Languages className="w-4 h-4" />
              <span className="text-sm font-medium">FR</span>
            </button>
            <div className="w-8 h-8 rounded-full bg-[#1B5E20] flex items-center justify-center text-white font-bold text-xs cursor-pointer">
              {role === 'admin' ? 'A' : 'D'}
            </div>
          </div>
        </header>

        {/* Tab Navigation */}
        <div className="bg-white border-b border-[#EEEEEA] px-4 sm:px-6 lg:px-8 overflow-x-auto">
          <div className="flex gap-1 -mb-px min-w-max">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={cn(
                  'flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-all duration-200 whitespace-nowrap',
                  activeTab === tab.id
                    ? 'border-[#2E7D32] text-[#2E7D32] bg-[#E8F5E9]/50'
                    : 'border-transparent text-[#75756B] hover:text-[#42423A] hover:border-[#BDBDB5]'
                )}
              >
                <tab.icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Page Content */}
        <main className="p-4 sm:p-6 lg:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
