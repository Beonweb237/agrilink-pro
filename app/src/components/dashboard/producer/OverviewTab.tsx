import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  TrendingDown,
  ShoppingCart,
  Package,
  MessageSquare,
  Users,
  Plus,
  Eye,
  Mail,
  ArrowRight,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { orders, products, producers } from '@/data/mockData';

interface OverviewTabProps {
  lang: 'fr' | 'en';
  onTabChange: (tab: string) => void;
  onOrderClick: (orderId: string) => void;
}

function useCountUp(target: number, duration = 1500) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    const start = performance.now();
    const animate = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [target, duration]);
  return val;
}

const revenueData = [
  { month: 'Jan', revenue: 8.2 },
  { month: 'Fév', revenue: 9.5 },
  { month: 'Mar', revenue: 11.2 },
  { month: 'Avr', revenue: 10.8 },
  { month: 'Mai', revenue: 12.1 },
  { month: 'Juin', revenue: 12.4 },
];

const topProducts = [
  { name: 'Café Arabica', pct: 35 },
  { name: 'Cacao fermenté', pct: 28 },
  { name: 'Cacao bio UTZ', pct: 18 },
  { name: 'Café Robusta', pct: 12 },
  { name: 'Autres', pct: 7 },
];

const statusBadge = (status: string) => {
  const map: Record<string, { bg: string; text: string; label: string }> = {
    pending: { bg: 'bg-amber-light', text: 'text-amber', label: 'En attente' },
    confirmed: { bg: 'bg-trust-bg', text: 'text-trust', label: 'Confirmée' },
    in_transit: { bg: 'bg-orange-50', text: 'text-orange', label: 'Expédiée' },
    delivered: { bg: 'bg-mint', text: 'text-green-status', label: 'Livrée' },
    cancelled: { bg: 'bg-red-light', text: 'text-red', label: 'Annulée' },
  };
  return map[status] || map.pending;
};

export default function OverviewTab({ lang, onTabChange, onOrderClick }: OverviewTabProps) {
  const t = (fr: string, en: string) => (lang === 'fr' ? fr : en);

  const producerProducts = useMemo(() => products.filter(p => p.producerId === 'p1'), []);
  const producerOrders = useMemo(() => orders.filter(o => o.sellerId === 'p1'), []);

  const caVal = useCountUp(12450000);
  const pendingOrders = producerOrders.filter(o => o.status === 'pending' || o.status === 'confirmed').length;
  const activeProducts = producerProducts.length;
  const unreadMessages = 5;

  const stats = [
    {
      label: t('Chiffre d\'affaires', 'Revenue'),
      value: caVal.toLocaleString('fr-FR') + ' FCFA',
      trend: '+18%',
      trendUp: true,
      icon: TrendingUp,
      subtitle: t('vs mois dernier', 'vs last month'),
    },
    {
      label: t('Commandes en cours', 'Pending orders'),
      value: String(pendingOrders),
      trend: '+3',
      trendUp: true,
      icon: ShoppingCart,
      subtitle: t('nouvelles commandes', 'new orders'),
    },
    {
      label: t('Produits en ligne', 'Active products'),
      value: String(activeProducts),
      trend: '2',
      trendUp: true,
      icon: Package,
      subtitle: t('en attente', 'pending'),
    },
    {
      label: t('Messages non lus', 'Unread messages'),
      value: String(unreadMessages),
      trend: '',
      trendUp: true,
      icon: MessageSquare,
      subtitle: '',
    },
  ];

  const recentOrders = producerOrders.slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
        className="bg-gradient-to-r from-forest to-leaf rounded-radius-xl p-6 text-white"
      >
        <h2 className="font-display font-bold text-heading-lg">
          {t('Bonjour, ', 'Hello, ')}{producers[0]?.name || t('Producteur', 'Producer')}
        </h2>
        <p className="text-white/70 mt-1">
          {t(
            'Voici un aperçu de votre activité aujourd\'hui. Vous avez ' + pendingOrders + ' commandes en cours.',
            'Here is an overview of your activity today. You have ' + pendingOrders + ' pending orders.'
          )}
        </p>
        <p className="text-white/50 text-body-sm mt-2">
          {new Date().toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </p>
      </motion.div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((s, i) => {
          const Icon = s.icon;
          return (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
              className="bg-white rounded-radius-lg border border-gray-100 p-5"
            >
              <div className="flex items-start justify-between">
                <div className="w-12 h-12 rounded-full bg-mint flex items-center justify-center">
                  <Icon className="w-5 h-5 text-leaf" />
                </div>
                {s.trend && (
                  <span className={`flex items-center gap-1 text-body-xs font-semibold ${s.trendUp ? 'text-green-status' : 'text-red'}`}>
                    {s.trendUp ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    {s.trend}
                  </span>
                )}
              </div>
              <div className="mt-4">
                <p className="text-mono-lg font-medium text-gray-900">{s.value}</p>
                <p className="text-label uppercase text-gray-500 mt-1">{s.label}</p>
                {s.subtitle && <p className="text-body-xs text-gray-400 mt-0.5">{s.subtitle}</p>}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Revenue Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
        className="bg-white rounded-radius-lg border border-gray-100 p-6"
      >
        <h3 className="font-display font-semibold text-heading-md text-gray-900 mb-6">
          {t('Chiffre d\'affaires (6 mois)', 'Revenue (6 months)')}
        </h3>
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2E7D32" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#2E7D32" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#EEEEEA" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#75756B' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 12, fill: '#75756B' }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}M`} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#fff',
                borderRadius: '10px',
                border: '1px solid #EEEEEA',
                boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
              }}
              formatter={(value: number) => [`${value}M FCFA`, t('CA', 'Revenue')]}
            />
            <Area type="monotone" dataKey="revenue" stroke="#2E7D32" strokeWidth={2} fill="url(#revGrad)" dot={{ fill: '#2E7D32', r: 5, stroke: '#fff', strokeWidth: 2 }} />
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Recent Orders + Top Products */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Recent Orders */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          className="xl:col-span-2 bg-white rounded-radius-lg border border-gray-100 p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-semibold text-heading-md text-gray-900">
              {t('Commandes récentes', 'Recent Orders')}
            </h3>
            <button
              onClick={() => onTabChange('orders')}
              className="flex items-center gap-1 text-body-sm text-leaf hover:text-forest font-medium transition-colors"
            >
              {t('Voir tout', 'See all')} <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50">
                  <th className="text-left text-label uppercase text-gray-500 px-4 py-3">{t('Commande', 'Order')}</th>
                  <th className="text-left text-label uppercase text-gray-500 px-4 py-3">{t('Client', 'Client')}</th>
                  <th className="text-left text-label uppercase text-gray-500 px-4 py-3">{t('Produits', 'Products')}</th>
                  <th className="text-left text-label uppercase text-gray-500 px-4 py-3">{t('Montant', 'Amount')}</th>
                  <th className="text-left text-label uppercase text-gray-500 px-4 py-3">{t('Statut', 'Status')}</th>
                  <th className="text-left text-label uppercase text-gray-500 px-4 py-3">{t('Date', 'Date')}</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => {
                  const sb = statusBadge(order.status);
                  return (
                    <tr
                      key={order.id}
                      onClick={() => onOrderClick(order.id)}
                      className="border-b border-gray-100 hover:bg-mint cursor-pointer transition-colors"
                    >
                      <td className="px-4 py-3 text-mono-md font-medium text-gray-900">{order.id}</td>
                      <td className="px-4 py-3 text-body-sm text-gray-700">{order.buyerName}</td>
                      <td className="px-4 py-3 text-body-sm text-gray-700">
                        {order.products.map(p => p.name).join(', ')}
                      </td>
                      <td className="px-4 py-3 text-mono-md font-medium text-gray-900">
                        {order.totalAmount.toLocaleString('fr-FR')} FCFA
                      </td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex px-3 py-1 rounded-radius-sm text-label font-medium ${sb.bg} ${sb.text}`}>
                          {sb.label}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-body-sm text-gray-500">
                        {new Date(order.createdAt).toLocaleDateString('fr-FR')}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Top Products */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          className="bg-white rounded-radius-lg border border-gray-100 p-6"
        >
          <h3 className="font-display font-semibold text-heading-md text-gray-900 mb-4">
            {t('Top produits', 'Top Products')}
          </h3>
          <div className="space-y-4">
            {topProducts.map((p, i) => (
              <div key={p.name}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-body-sm text-gray-700">{p.name}</span>
                  <span className="text-body-sm font-medium text-gray-900">{p.pct}%</span>
                </div>
                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${p.pct}%` }}
                    transition={{ duration: 0.8, delay: 0.6 + i * 0.1, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
                    className="h-full bg-leaf rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
        className="bg-white rounded-radius-lg border border-gray-100 p-6"
      >
        <h3 className="font-display font-semibold text-heading-md text-gray-900 mb-4">
          {t('Actions rapides', 'Quick Actions')}
        </h3>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => onTabChange('products')}
            className="flex items-center gap-2 px-5 py-3 bg-leaf text-white font-semibold rounded-radius-md hover:bg-forest hover:shadow-[0_4px_16px_rgba(27,94,32,0.25)] hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            <Plus className="w-4 h-4" />
            {t('Ajouter un produit', 'Add a product')}
          </button>
          <button
            onClick={() => onTabChange('orders')}
            className="flex items-center gap-2 px-5 py-3 border border-gray-100 text-gray-700 font-medium rounded-radius-md hover:border-leaf hover:text-leaf hover:bg-mint transition-all"
          >
            <Eye className="w-4 h-4" />
            {t('Voir les commandes', 'View orders')}
          </button>
          <button
            onClick={() => {}}
            className="flex items-center gap-2 px-5 py-3 border border-gray-100 text-gray-700 font-medium rounded-radius-md hover:border-leaf hover:text-leaf hover:bg-mint transition-all"
          >
            <Mail className="w-4 h-4" />
            {t('Répondre aux messages', 'Reply to messages')}
          </button>
          <button
            onClick={() => onTabChange('settings')}
            className="flex items-center gap-2 px-5 py-3 text-leaf font-medium rounded-radius-md hover:bg-mint transition-all"
          >
            <Users className="w-4 h-4" />
            {t('Modifier mon profil', 'Edit profile')}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
