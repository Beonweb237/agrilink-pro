import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from '@/components/dashboard/producer/Sidebar';
import Topbar from '@/components/dashboard/producer/Topbar';
import OverviewTab from '@/components/dashboard/producer/OverviewTab';
import ProductsTab from '@/components/dashboard/producer/ProductsTab';
import OrdersTab from '@/components/dashboard/producer/OrdersTab';
import AnalyticsTab from '@/components/dashboard/producer/AnalyticsTab';
import LocationTab from '@/components/dashboard/producer/LocationTab';
import SettingsTab from '@/components/dashboard/producer/SettingsTab';

const tabLabels: Record<string, { fr: string; en: string }> = {
  overview: { fr: 'Vue d\'ensemble', en: 'Overview' },
  products: { fr: 'Mes produits', en: 'My Products' },
  orders: { fr: 'Commandes', en: 'Orders' },
  analytics: { fr: 'Statistiques', en: 'Analytics' },
  location: { fr: 'Ma localisation', en: 'My Location' },
  settings: { fr: 'Paramètres', en: 'Settings' },
};

export default function ProducerDashboard() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [lang, setLang] = useState<'fr' | 'en'>('fr');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [detailOrderId, setDetailOrderId] = useState<string | null>(null);

  // Auth check
  const auth = JSON.parse(localStorage.getItem('agrilink_auth') || '{}');
  const user = auth.user;
  const isProducer = user?.role === 'producer' || !user; // Allow demo access

  // Tab from URL
  const activeTab = searchParams.get('tab') || 'overview';

  const setTab = (tab: string) => {
    if (tab === 'overview') {
      setSearchParams({});
    } else {
      setSearchParams({ tab });
    }
  };

  const toggleLang = () => setLang(prev => prev === 'fr' ? 'en' : 'fr');

  if (!isProducer) {
    return (
      <div className="min-h-[100dvh] flex items-center justify-center bg-cream p-4">
        <div className="bg-white rounded-radius-xl p-8 max-w-md w-full text-center shadow-card">
          <div className="w-16 h-16 rounded-full bg-amber-light flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-amber" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h2 className="font-display font-bold text-heading-lg text-gray-900 mb-2">
            {lang === 'fr' ? 'Accès restreint' : 'Restricted Access'}
          </h2>
          <p className="text-body-md text-gray-500 mb-6">
            {lang === 'fr'
              ? 'Vous devez être connecté en tant que producteur pour accéder à cette page.'
              : 'You must be logged in as a producer to access this page.'}
          </p>
          <a
            href="#/login"
            className="inline-flex items-center gap-2 px-6 py-3 bg-leaf text-white font-semibold rounded-radius-md hover:bg-forest transition-all"
          >
            {lang === 'fr' ? 'Se connecter' : 'Login'}
          </a>
        </div>
      </div>
    );
  }

  const pageTitle = tabLabels[activeTab]?.[lang] || tabLabels.overview[lang];

  return (
    <div className="min-h-[100dvh] bg-cream">
      {/* Sidebar */}
      <Sidebar
        lang={lang}
        activeTab={activeTab}
        onTabChange={setTab}
        isCollapsed={sidebarCollapsed}
        onCollapseChange={setSidebarCollapsed}
      />

      {/* Main area */}
      <div
        className="transition-all duration-300 min-h-[100dvh] flex flex-col"
        style={{ marginLeft: sidebarCollapsed ? 72 : 260 }}
      >
        {/* Topbar */}
        <Topbar
          title={pageTitle}
          lang={lang}
          onLangToggle={toggleLang}
          sidebarCollapsed={sidebarCollapsed}
        />

        {/* Content */}
        <main className="flex-1 pt-[64px] p-6 lg:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
            >
              {activeTab === 'overview' && (
                <OverviewTab
                  lang={lang}
                  onTabChange={setTab}
                  onOrderClick={(id) => {
                    setDetailOrderId(id);
                    setTab('orders');
                  }}
                />
              )}
              {activeTab === 'products' && <ProductsTab lang={lang} />}
              {activeTab === 'orders' && (
                <OrdersTab
                  lang={lang}
                  onOrderClick={setDetailOrderId}
                  detailOrderId={detailOrderId}
                  onCloseDetail={() => setDetailOrderId(null)}
                />
              )}
              {activeTab === 'analytics' && <AnalyticsTab lang={lang} />}
              {activeTab === 'location' && <LocationTab lang={lang} />}
              {activeTab === 'settings' && <SettingsTab lang={lang} />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
