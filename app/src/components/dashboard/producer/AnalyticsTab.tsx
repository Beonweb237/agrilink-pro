import { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  ShoppingBag,
  Users,
  BarChart3,
  Download,
  FileSpreadsheet,
  FileText,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { orders } from '@/data/mockData';

interface AnalyticsTabProps {
  lang: 'fr' | 'en';
}

const revenueData = [
  { month: 'Jan', revenue: 8.2, orders: 6 },
  { month: 'Fév', revenue: 9.5, orders: 8 },
  { month: 'Mar', revenue: 11.2, orders: 10 },
  { month: 'Avr', revenue: 10.8, orders: 9 },
  { month: 'Mai', revenue: 12.1, orders: 7 },
  { month: 'Juin', revenue: 12.4, orders: 8 },
];

const topProductsData = [
  { name: 'Café Arabica', revenue: 23.5 },
  { name: 'Cacao fermenté', revenue: 18.2 },
  { name: 'Cacao bio UTZ', revenue: 12.1 },
  { name: 'Café Robusta', revenue: 8.4 },
  { name: 'Mangue Kent', revenue: 5.2 },
];

const distributorData = [
  { name: 'Littoral', value: 35, color: '#2E7D32' },
  { name: 'Centre', value: 25, color: '#1565C0' },
  { name: 'Ouest', value: 20, color: '#81C784' },
  { name: 'Nord', value: 12, color: '#F9A825' },
  { name: 'Sud', value: 8, color: '#EF6C00' },
];

const categoryData = [
  { name: 'Café', value: 35, color: '#2E7D32' },
  { name: 'Cacao', value: 28, color: '#1565C0' },
  { name: 'Fruits', value: 18, color: '#81C784' },
  { name: 'Céréales', value: 12, color: '#F9A825' },
  { name: 'Autres', value: 7, color: '#EEEEEA' },
];

const orderStatusData = [
  { name: 'Livrées', value: 45, color: '#388E3C' },
  { name: 'En cours', value: 30, color: '#1565C0' },
  { name: 'En attente', value: 15, color: '#F9A825' },
  { name: 'Annulées', value: 10, color: '#D32F2F' },
];

export default function AnalyticsTab({ lang }: AnalyticsTabProps) {
  const t = (fr: string, en: string) => lang === 'fr' ? fr : en;

  const producerOrders = useMemo(() => orders.filter(o => o.sellerId === 'p1'), []);
  const totalRevenue = 67200000;
  const totalOrders = producerOrders.length;
  const avgOrderValue = totalOrders > 0 ? Math.round(totalRevenue / totalOrders) : 0;
  const repeatRate = 73;

  const metrics = [
    {
      label: t('CA total (année)', 'Total Revenue (year)'),
      value: (totalRevenue / 1000000).toFixed(1) + 'M FCFA',
      icon: TrendingUp,
      color: 'text-green-status',
      bg: 'bg-mint',
    },
    {
      label: t('Nombre de commandes', 'Order count'),
      value: String(totalOrders),
      icon: ShoppingBag,
      color: 'text-trust',
      bg: 'bg-trust-bg',
    },
    {
      label: t('Panier moyen', 'Average order'),
      value: (avgOrderValue / 1000000).toFixed(1) + 'M FCFA',
      icon: BarChart3,
      color: 'text-orange',
      bg: 'bg-orange-50',
    },
    {
      label: t('Taux de répétition', 'Repeat rate'),
      value: repeatRate + '%',
      icon: Users,
      color: 'text-purple',
      bg: 'bg-purple-50',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-bold text-heading-xl text-gray-900">{t('Statistiques', 'Analytics')}</h2>
          <p className="text-body-sm text-gray-500 mt-1">{t('Vue d\'ensemble de vos performances', 'Overview of your performance')}</p>
        </div>
        <div className="flex gap-2">
          <button className="inline-flex items-center gap-2 px-4 py-2.5 border border-gray-100 text-gray-700 rounded-radius-md text-body-sm font-medium hover:bg-mint hover:text-leaf hover:border-leaf transition-all">
            <FileSpreadsheet className="w-4 h-4" />
            Excel
          </button>
          <button className="inline-flex items-center gap-2 px-4 py-2.5 border border-gray-100 text-gray-700 rounded-radius-md text-body-sm font-medium hover:bg-mint hover:text-leaf hover:border-leaf transition-all">
            <FileText className="w-4 h-4" />
            PDF
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {metrics.map((m, i) => {
          const Icon = m.icon;
          return (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
              className="bg-white rounded-radius-lg border border-gray-100 p-5"
            >
              <div className={`w-12 h-12 rounded-full ${m.bg} flex items-center justify-center mb-4`}>
                <Icon className={`w-5 h-5 ${m.color}`} />
              </div>
              <p className="text-mono-lg font-medium text-gray-900">{m.value}</p>
              <p className="text-label uppercase text-gray-500 mt-1">{m.label}</p>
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
          {t('Chiffre d\'affaires & Commandes', 'Revenue & Orders')}
        </h3>
        <ResponsiveContainer width="100%" height={320}>
          <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="revGrad2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2E7D32" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#2E7D32" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#EEEEEA" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#75756B' }} axisLine={false} tickLine={false} />
            <YAxis yAxisId="left" tick={{ fontSize: 12, fill: '#75756B' }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}M`} />
            <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 12, fill: '#75756B' }} axisLine={false} tickLine={false} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#fff',
                borderRadius: '10px',
                border: '1px solid #EEEEEA',
                boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
              }}
            />
            <Area yAxisId="left" type="monotone" dataKey="revenue" stroke="#2E7D32" strokeWidth={2} fill="url(#revGrad2)" dot={{ fill: '#2E7D32', r: 5, stroke: '#fff', strokeWidth: 2 }} name={t('CA (M FCFA)', 'Revenue (M FCFA)')} />
            <Area yAxisId="right" type="monotone" dataKey="orders" stroke="#1565C0" strokeWidth={2} fill="transparent" dot={{ fill: '#1565C0', r: 5, stroke: '#fff', strokeWidth: 2 }} name={t('Commandes', 'Orders')} />
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top Products Bar Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          className="bg-white rounded-radius-lg border border-gray-100 p-6"
        >
          <h3 className="font-display font-semibold text-heading-md text-gray-900 mb-4">
            {t('Top produits', 'Top Products')}
          </h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={topProductsData} layout="vertical" margin={{ top: 0, right: 20, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#EEEEEA" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 11, fill: '#75756B' }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}M`} />
              <YAxis dataKey="name" type="category" tick={{ fontSize: 11, fill: '#75756B' }} axisLine={false} tickLine={false} width={100} />
              <Tooltip contentStyle={{ borderRadius: '10px', border: '1px solid #EEEEEA', boxShadow: '0 4px 16px rgba(0,0,0,0.08)' }} formatter={(v: number) => [`${v}M FCFA`, t('CA', 'Revenue')]} />
              <Bar dataKey="revenue" fill="#2E7D32" radius={[0, 4, 4, 0]} barSize={24} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Distributor Activity Pie */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          className="bg-white rounded-radius-lg border border-gray-100 p-6"
        >
          <h3 className="font-display font-semibold text-heading-md text-gray-900 mb-4">
            {t('Distributeurs par région', 'Distributors by Region')}
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={distributorData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                {distributorData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: '10px', border: '1px solid #EEEEEA' }} formatter={(v: number) => [`${v}%`, t('Part', 'Share')]} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-3 mt-3 justify-center">
            {distributorData.map(d => (
              <div key={d.name} className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }} />
                <span className="text-body-xs text-gray-600">{d.name} ({d.value}%)</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Order Status Donut */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          className="bg-white rounded-radius-lg border border-gray-100 p-6"
        >
          <h3 className="font-display font-semibold text-heading-md text-gray-900 mb-4">
            {t('Répartition des commandes', 'Order Distribution')}
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={orderStatusData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                {orderStatusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: '10px', border: '1px solid #EEEEEA' }} formatter={(v: number, n: string) => [`${v}%`, n]} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-3 mt-3 justify-center">
            {orderStatusData.map(d => (
              <div key={d.name} className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }} />
                <span className="text-body-xs text-gray-600">{d.name} ({d.value}%)</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Sales by Category */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
        className="bg-white rounded-radius-lg border border-gray-100 p-6"
      >
        <h3 className="font-display font-semibold text-heading-md text-gray-900 mb-4">
          {t('Ventes par catégorie', 'Sales by Category')}
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
          {categoryData.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 + i * 0.1 }}
              className="text-center p-4 rounded-radius-md bg-gray-50"
            >
              <div className="w-12 h-12 rounded-full mx-auto mb-2 flex items-center justify-center" style={{ backgroundColor: cat.color + '20' }}>
                <div className="w-4 h-4 rounded-full" style={{ backgroundColor: cat.color }} />
              </div>
              <p className="text-body-sm font-medium text-gray-900">{cat.name}</p>
              <p className="text-mono-md text-gray-700 mt-1">{cat.value}%</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Export */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
        className="bg-white rounded-radius-lg border border-gray-100 p-6"
      >
        <h3 className="font-display font-semibold text-heading-md text-gray-900 mb-4">
          {t('Exporter mes données', 'Export my data')}
        </h3>
        <div className="flex flex-wrap gap-3">
          <button className="inline-flex items-center gap-2 px-5 py-3 border border-gray-100 text-gray-700 rounded-radius-md text-body-sm font-medium hover:bg-mint hover:text-leaf hover:border-leaf transition-all">
            <FileSpreadsheet className="w-4 h-4" />
            Excel (.xlsx)
          </button>
          <button className="inline-flex items-center gap-2 px-5 py-3 border border-gray-100 text-gray-700 rounded-radius-md text-body-sm font-medium hover:bg-mint hover:text-leaf hover:border-leaf transition-all">
            <FileText className="w-4 h-4" />
            PDF
          </button>
          <button className="inline-flex items-center gap-2 px-5 py-3 border border-gray-100 text-gray-700 rounded-radius-md text-body-sm font-medium hover:bg-mint hover:text-leaf hover:border-leaf transition-all">
            <Download className="w-4 h-4" />
            CSV
          </button>
        </div>
      </motion.div>
    </div>
  );
}
