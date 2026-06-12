import { useState, useMemo, useCallback } from 'react';
import { Link } from 'react-router';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  Map as MapIcon,
  Heart,
  BarChart3,
  TrendingUp,
  TrendingDown,
  ShoppingCart,
  Star,
  MapPin,
  MessageCircle,
  Search,
  Filter,
  Package,
  Users,
  PiggyBank,
  ArrowRight,
  Trash2,
  Send,
  Download,
  Calculator,
} from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Icon } from 'leaflet';
import {
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import DashboardShell from '@/components/dashboard/DashboardShell';
import { producers } from '@/data/mockData';
import 'leaflet/dist/leaflet.css';

// Fix for default Leaflet marker icons
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

// @ts-expect-error Leaflet default icon override
delete Icon.Default.prototype._getIconUrl;
Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

/* ──────────────────────── ANIMATION VARIANTS ──────────────────────── */
const staggerContainer = {
  animate: { transition: { staggerChildren: 0.08 } },
};

const staggerChild = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
};

/* ──────────────────────── MOCK DATA ──────────────────────── */
const spendingData = [
  { month: 'Jan', amount: 18500000, orders: 8 },
  { month: 'Fev', amount: 22100000, orders: 10 },
  { month: 'Mar', amount: 19800000, orders: 9 },
  { month: 'Avr', amount: 25200000, orders: 12 },
  { month: 'Mai', amount: 27000000, orders: 13 },
  { month: 'Juin', amount: 28500000, orders: 14 },
];

const categoryData = [
  { name: 'Céréales', value: 7200000, color: '#2E7D32' },
  { name: 'Fruits', value: 5800000, color: '#1565C0' },
  { name: 'Légumes', value: 4200000, color: '#EF6C00' },
  { name: 'Viandes', value: 3800000, color: '#6A1B9A' },
  { name: 'Tubercules', value: 3200000, color: '#F9A825' },
  { name: 'Epices', value: 2800000, color: '#D32F2F' },
  { name: 'Autres', value: 1500000, color: '#75756B' },
];

const savingsComparison = [
  { category: 'Céréales', traditional: 8500000, agrilink: 6200000 },
  { category: 'Fruits', traditional: 7200000, agrilink: 5100000 },
  { category: 'Légumes', traditional: 5500000, agrilink: 3800000 },
  { category: 'Viandes', traditional: 4800000, agrilink: 3500000 },
  { category: 'Tubercules', traditional: 4100000, agrilink: 2800000 },
  { category: 'Epices', traditional: 3500000, agrilink: 2400000 },
];

const topProducers = [
  { name: 'Coop. Café du Haut-Penja', spent: 8500000, orders: 12 },
  { name: 'Plantations du Moungo', spent: 6200000, orders: 9 },
  { name: 'Ferme Avicole Nkono', spent: 4800000, orders: 7 },
  { name: 'Société des Cultures de la Sanaga', spent: 4100000, orders: 6 },
  { name: 'Cacaoyères de Mbanga', spent: 3800000, orders: 5 },
];

const distributorOrders = [
  { id: 'CMD-2026-0115', items: 'Maïs 10T + Haricot 2T', producer: 'Société des Cultures de la Sanaga', amount: 5200000, status: 'pending', progress: 1 },
  { id: 'CMD-2026-0122', items: 'Tilapia 200kg + Crevettes 100kg', producer: 'Ferme Aquacole de Douala', amount: 950000, status: 'confirmed', progress: 3 },
  { id: 'CMD-2026-0120', items: 'Plantain 5T + Manioc 8T', producer: 'Plantations du Moungo', amount: 4150000, status: 'negotiating', progress: 2 },
  { id: 'CMD-2026-0118', items: 'Café Arabica 500kg', producer: 'Coop. Café du Haut-Penja', amount: 1750000, status: 'delivered', progress: 5 },
  { id: 'CMD-2026-0112', items: 'Poulet de chair 50 cartons', producer: 'Ferme Avicole Nkono', amount: 175000, status: 'in_transit', progress: 4 },
  { id: 'CMD-2026-0108', items: 'Gingembre sec 50kg + Curcuma 30kg', producer: 'Coop. des Epices de l\'Ouest', amount: 224000, status: 'confirmed', progress: 3 },
];

const favoriteProducers = [
  { ...producers[0], lastOrder: 'il y a 3 jours', totalSpent: 8500000, ordersCount: 12 },
  { ...producers[2], lastOrder: 'il y a 7 jours', totalSpent: 6200000, ordersCount: 9 },
  { ...producers[4], lastOrder: 'il y a 12 jours', totalSpent: 4800000, ordersCount: 7 },
  { ...producers[8], lastOrder: 'il y a 15 jours', totalSpent: 3800000, ordersCount: 5 },
  { ...producers[10], lastOrder: 'il y a 20 jours', totalSpent: 4100000, ordersCount: 6 },
  { ...producers[12], lastOrder: 'il y a 25 jours', totalSpent: 2900000, ordersCount: 4 },
];

const partnerProducers = [
  { name: 'Coop. Café du Haut-Penja', type: 'Coopérative', products: 'Café Arabica, Café Robusta', totalSpent: 8500000, lastOrder: '2026-06-01', reliability: 96 },
  { name: 'Plantations du Moungo', type: 'Plantation', products: 'Banane, Plantain, Cacao', totalSpent: 6200000, lastOrder: '2026-05-28', reliability: 98 },
  { name: 'Ferme Avicole Nkono', type: 'Ferme', products: 'Poulet, Œufs', totalSpent: 4800000, lastOrder: '2026-05-25', reliability: 94 },
  { name: 'Cacaoyères de Mbanga', type: 'Coopérative', products: 'Cacao fermenté', totalSpent: 3800000, lastOrder: '2026-05-20', reliability: 97 },
  { name: 'Société des Cultures de la Sanaga', type: 'SARL', products: 'Maïs, Soja, Riz', totalSpent: 4100000, lastOrder: '2026-05-18', reliability: 93 },
  { name: 'Coop. des Epices de l\'Ouest', type: 'Coopérative', products: 'Gingembre, Curcuma', totalSpent: 2100000, lastOrder: '2026-05-10', reliability: 94 },
];

// Producer locations for map
const producerLocations = [
  { id: 'p1', lat: 4.5833, lng: 9.6833, name: 'Coopérative Café du Haut-Penja', location: 'Penja', score: 96, filiere: 'Café' },
  { id: 'p2', lat: 5.4667, lng: 10.4167, name: 'Les Vergers de Bafoussam', location: 'Bafoussam', score: 92, filiere: 'Fruits' },
  { id: 'p3', lat: 4.95, lng: 9.93, name: 'Plantations du Moungo', location: 'Nkongsamba', score: 98, filiere: 'Cacao' },
  { id: 'p4', lat: 10.34, lng: 15.23, name: 'Coopérative Rizicole de Yagoua', location: 'Yagoua', score: 88, filiere: 'Céréales' },
  { id: 'p5', lat: 3.85, lng: 11.52, name: 'Ferme Avicole Nkono', location: 'Yaoundé', score: 94, filiere: 'Volaille' },
  { id: 'p6', lat: 4.05, lng: 9.7, name: 'Huilerie du Cameroun', location: 'Douala', score: 90, filiere: 'Palmier à huile' },
  { id: 'p7', lat: 10.59, lng: 14.32, name: 'Coopérative Maraîchère de Maroua', location: 'Maroua', score: 85, filiere: 'Légumes' },
  { id: 'p8', lat: 3.98, lng: 11.93, name: 'Ferme Porcine de Mfou', location: 'Mfou', score: 91, filiere: 'Volaille' },
  { id: 'p9', lat: 4.6167, lng: 9.5667, name: 'Cacaoyères de Mbanga', location: 'Mbanga', score: 97, filiere: 'Cacao' },
  { id: 'p10', lat: 5.73, lng: 10.9, name: 'Coopérative Laitière du Noun', location: 'Foumban', score: 89, filiere: 'Miel' },
  { id: 'p11', lat: 3.8, lng: 10.13, name: 'Société des Cultures de la Sanaga', location: 'Édéa', score: 93, filiere: 'Céréales' },
  { id: 'p12', lat: 4.75, lng: 11.18, name: 'Vergers de la Mé', location: 'Bafia', score: 87, filiere: 'Fruits' },
  { id: 'p13', lat: 4.05, lng: 9.75, name: 'Ferme Aquacole de Douala', location: 'Douala', score: 95, filiere: 'Poisson' },
  { id: 'p14', lat: 4.3, lng: 11.58, name: 'Igname et Manioc du Centre', location: 'Ntui', score: 86, filiere: 'Tubercules' },
  { id: 'p15', lat: 5.15, lng: 10.18, name: 'Coopérative des Epices de l\'Ouest', location: 'Bafang', score: 94, filiere: 'Epices' },
];

const statusConfig: Record<string, { label: string; color: string; bg: string; border: string }> = {
  pending: { label: 'En attente', color: '#EF6C00', bg: '#FFF8E1', border: '#EF6C00' },
  confirmed: { label: 'Confirmée', color: '#388E3C', bg: '#E8F5E9', border: '#388E3C' },
  negotiating: { label: 'Négociation', color: '#F9A825', bg: '#FFF8E1', border: '#F9A825' },
  delivered: { label: 'Livrée', color: '#2E7D32', bg: '#E8F5E9', border: '#2E7D32' },
  in_transit: { label: 'En transit', color: '#1565C0', bg: '#E3F2FD', border: '#1565C0' },
};

const filiereColors: Record<string, string> = {
  Café: '#2E7D32', Cacao: '#5D4037', Céréales: '#F9A825', Volaille: '#D32F2F',
  'Palmier à huile': '#8BC34A', Légumes: '#388E3C', Fruits: '#EF6C00', Miel: '#FFB300',
  Poisson: '#1565C0', Tubercules: '#795548', Epices: '#E64A19',
};

/* ──────────────────────── TAB 1: OVERVIEW ──────────────────────── */
function OverviewTab() {
  const stats = [
    { label: 'Dépenses (mois)', value: '28 500 000 FCFA', icon: ShoppingCart, trend: '+12%', up: true },
    { label: 'Commandes actives', value: '5', icon: Package, trend: '2 en négociation', up: true },
    { label: 'Fournisseurs actifs', value: '8', icon: Users, trend: '+2 ce mois', up: true },
    { label: 'Économies réalisées', value: '8 200 000 FCFA', icon: PiggyBank, trend: '+28% vs ancien canal', up: true },
  ];

  return (
    <motion.div variants={staggerContainer} initial="initial" animate="animate" className="space-y-6">
      {/* Welcome Banner */}
      <motion.div variants={staggerChild} className="bg-gradient-to-r from-[#1B5E20] to-[#2E7D32] rounded-2xl p-6 text-white">
        <h2 className="font-display font-bold text-2xl sm:text-3xl">Bonjour, Distributeur</h2>
        <p className="text-white/70 mt-1">Mardi 3 juin 2026</p>
        <div className="flex flex-wrap gap-3 mt-4">
          {['3 commandes en cours', '5 messages non lus', '2 devis en attente'].map((pill) => (
            <span key={pill} className="px-3 py-1.5 bg-white/15 rounded-full text-sm font-medium">{pill}</span>
          ))}
        </div>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <motion.div
            key={stat.label}
            variants={staggerChild}
            className="bg-white border border-[#EEEEEA] rounded-2xl p-5"
          >
            <div className="flex items-start justify-between">
              <div className="w-12 h-12 rounded-xl bg-[#E8F5E9] flex items-center justify-center">
                <stat.icon className="w-6 h-6 text-[#2E7D32]" />
              </div>
              <span className={`flex items-center gap-1 text-xs font-semibold ${stat.up ? 'text-[#388E3C]' : 'text-[#D32F2F]'}`}>
                {stat.up ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                {stat.trend}
              </span>
            </div>
            <p className="mt-4 font-mono text-2xl font-medium text-[#1A1A14]">{stat.value}</p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#75756B]">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Spending Chart */}
      <motion.div variants={staggerChild} className="bg-white border border-[#EEEEEA] rounded-2xl p-6">
        <h3 className="font-display font-semibold text-lg text-[#1A1A14] mb-4">Dépenses mensuelles</h3>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={spendingData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#EEEEEA" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#75756B' }} axisLine={{ stroke: '#EEEEEA' }} />
            <YAxis tick={{ fontSize: 12, fill: '#75756B' }} axisLine={{ stroke: '#EEEEEA' }} tickFormatter={(v) => `${(v / 1000000).toFixed(0)}M`} />
            <Tooltip
              contentStyle={{ background: '#fff', border: '1px solid #EEEEEA', borderRadius: '10px', fontSize: '13px' }}
              formatter={(value: number) => [`${value.toLocaleString()} FCFA`, 'Montant']}
            />
            <Bar dataKey="amount" fill="#1565C0" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Active Orders */}
      <motion.div variants={staggerChild}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display font-semibold text-lg text-[#1A1A14]">Commandes actives</h3>
          <Link to="/orders" className="text-sm font-medium text-[#2E7D32] hover:underline flex items-center gap-1">
            Voir tout <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {distributorOrders.slice(0, 3).map((order) => {
            const s = statusConfig[order.status];
            return (
              <motion.div
                key={order.id}
                whileHover={{ y: -4, boxShadow: '0 8px 32px rgba(0,0,0,0.12)' }}
                transition={{ duration: 0.2 }}
                className="bg-white border border-[#EEEEEA] rounded-2xl p-5 border-l-4"
                style={{ borderLeftColor: s.border }}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold font-mono text-[#75756B]">{order.id}</span>
                  <span className="px-2.5 py-1 rounded-full text-xs font-semibold" style={{ background: s.bg, color: s.color }}>
                    {s.label}
                  </span>
                </div>
                <p className="text-sm font-medium text-[#1A1A14] mb-1">{order.items}</p>
                <p className="text-xs text-[#75756B] mb-3">{order.producer}</p>
                <div className="flex items-center justify-between">
                  <span className="font-mono font-semibold text-[#1A1A14]">{order.amount.toLocaleString()} FCFA</span>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((step) => (
                      <div
                        key={step}
                        className="w-2 h-2 rounded-full"
                        style={{ background: step <= order.progress ? s.color : '#EEEEEA' }}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Recommended Producers */}
      <motion.div variants={staggerChild}>
        <h3 className="font-display font-semibold text-lg text-[#1A1A14] mb-4">Producteurs recommandés</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {producers.slice(0, 4).map((producer) => (
            <motion.div
              key={producer.id}
              whileHover={{ y: -4, boxShadow: '0 8px 32px rgba(0,0,0,0.12)' }}
              transition={{ duration: 0.2 }}
              className="bg-white border border-[#EEEEEA] rounded-2xl p-4"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-14 h-14 rounded-xl bg-[#E8F5E9] flex items-center justify-center text-[#2E7D32] font-bold text-lg shrink-0">
                  {producer.name.charAt(0)}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#1A1A14] truncate">{producer.name}</p>
                  <div className="flex items-center gap-1 text-xs text-[#75756B]">
                    <MapPin className="w-3 h-3" /> {producer.location}
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 text-[#F9A825]" />
                  <span className="text-xs font-medium">{producer.reliabilityScore}/100</span>
                </div>
                <span className="text-xs text-[#75756B]">{producer.filieres[0]}</span>
              </div>
              <button className="mt-3 w-full py-2 text-sm font-medium text-[#2E7D32] bg-[#E8F5E9] rounded-lg hover:bg-[#2E7D32] hover:text-white transition-colors">
                Voir le profil
              </button>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Quick Search */}
      <motion.div variants={staggerChild} className="bg-white border border-[#EEEEEA] rounded-2xl p-6">
        <div className="relative max-w-2xl mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#BDBDB5]" />
          <input
            type="text"
            placeholder="Rechercher un produit, un producteur..."
            className="w-full pl-12 pr-4 py-4 bg-[#FAFAF5] border border-[#EEEEEA] rounded-2xl text-base text-[#42423A] placeholder:text-[#BDBDB5] focus:outline-none focus:border-[#2E7D32] focus:ring-2 focus:ring-[#2E7D32]/10 transition-all"
          />
        </div>
        <div className="flex flex-wrap justify-center gap-2 mt-4">
          <span className="text-xs text-[#75756B]">Recherches populaires :</span>
          {['Café Arabica', 'Huile de palme', 'Mangue fraîche'].map((term) => (
            <span key={term} className="px-3 py-1 bg-[#E8F5E9] text-[#2E7D32] rounded-full text-xs font-medium cursor-pointer hover:bg-[#2E7D32] hover:text-white transition-colors">
              {term}
            </span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ──────────────────────── TAB 2: PRODUCER MAP ──────────────────────── */
function ProducerMapTab() {
  const [selectedProducer, setSelectedProducer] = useState<string | null>(null);
  const [filterCategory, setFilterCategory] = useState('');
  const [filterMinRating, setFilterMinRating] = useState(0);
  const [viewMode, setViewMode] = useState<'map' | 'split'>('map');

  const filteredProducers = useMemo(() => {
    return producerLocations.filter((p) => {
      if (filterCategory && p.filiere !== filterCategory) return false;
      if (p.score < filterMinRating) return false;
      return true;
    });
  }, [filterCategory, filterMinRating]);

  const categories = Array.from(new Set(producerLocations.map((p) => p.filiere)));

  const customIcon = (filiere: string) =>
    new Icon({
      iconUrl: `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='28' viewBox='0 0 28 28'%3E%3Ccircle cx='14' cy='14' r='12' fill='${encodeURIComponent(filiereColors[filiere] || '#2E7D32')}' stroke='white' stroke-width='2'/%3E%3C/svg%3E`,
      iconSize: [28, 28],
      iconAnchor: [14, 14],
      popupAnchor: [0, -14],
    });

  return (
    <motion.div variants={staggerContainer} initial="initial" animate="animate" className="space-y-4">
      {/* Filters + View Toggle */}
      <motion.div variants={staggerChild} className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 bg-white border border-[#EEEEEA] rounded-xl px-3 py-2">
          <Filter className="w-4 h-4 text-[#75756B]" />
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="text-sm bg-transparent text-[#42423A] focus:outline-none"
          >
            <option value="">Toutes les catégories</option>
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div className="flex items-center gap-2 bg-white border border-[#EEEEEA] rounded-xl px-3 py-2">
          <Star className="w-4 h-4 text-[#75756B]" />
          <select
            value={filterMinRating}
            onChange={(e) => setFilterMinRating(Number(e.target.value))}
            className="text-sm bg-transparent text-[#42423A] focus:outline-none"
          >
            <option value={0}>Score min</option>
            <option value={85}>85+</option>
            <option value={90}>90+</option>
            <option value={95}>95+</option>
          </select>
        </div>
        <div className="ml-auto flex bg-white border border-[#EEEEEA] rounded-xl overflow-hidden">
          <button
            onClick={() => setViewMode('map')}
            className={`px-4 py-2 text-sm font-medium transition-colors ${viewMode === 'map' ? 'bg-[#2E7D32] text-white' : 'text-[#75756B] hover:bg-[#F5F5F0]'}`}
          >
            Carte
          </button>
          <button
            onClick={() => setViewMode('split')}
            className={`px-4 py-2 text-sm font-medium transition-colors ${viewMode === 'split' ? 'bg-[#2E7D32] text-white' : 'text-[#75756B] hover:bg-[#F5F5F0]'}`}
          >
            Split
          </button>
        </div>
      </motion.div>

      {/* Map + Optional List */}
      <motion.div variants={staggerChild} className={`grid gap-4 ${viewMode === 'split' ? 'grid-cols-1 lg:grid-cols-3' : 'grid-cols-1'}`}>
        <div className={`bg-white border border-[#EEEEEA] rounded-2xl overflow-hidden ${viewMode === 'split' ? 'lg:col-span-2' : ''}`} style={{ height: 550 }}>
          <MapContainer center={[5.0, 12.0]} zoom={6} style={{ width: '100%', height: '100%' }}>
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {filteredProducers.map((producer) => (
              <Marker
                key={producer.id}
                position={[producer.lat, producer.lng]}
                icon={customIcon(producer.filiere)}
                eventHandlers={{
                  click: () => setSelectedProducer(producer.id),
                }}
              >
                <Popup>
                  <div className="p-1 min-w-[200px]">
                    <p className="font-semibold text-sm text-[#1A1A14]">{producer.name}</p>
                    <div className="flex items-center gap-1 text-xs text-[#75756B] mt-1">
                      <MapPin className="w-3 h-3" /> {producer.location}
                    </div>
                    <div className="flex items-center gap-1 text-xs mt-1">
                      <Star className="w-3 h-3 text-[#F9A825]" />
                      <span className="font-medium">{producer.score}/100 Reliability</span>
                    </div>
                    <div className="flex gap-2 mt-3">
                      <Link to={`/marketplace?producer=${producer.id}`} className="flex-1 py-1.5 text-center text-xs font-medium bg-[#2E7D32] text-white rounded-md hover:bg-[#1B5E20] transition-colors">
                        Voir profil
                      </Link>
                      <Link to="/messages" className="flex-1 py-1.5 text-center text-xs font-medium bg-[#E3F2FD] text-[#1565C0] rounded-md hover:bg-[#1565C0] hover:text-white transition-colors">
                        Contacter
                      </Link>
                    </div>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>

        {viewMode === 'split' && (
          <div className="bg-white border border-[#EEEEEA] rounded-2xl p-4 overflow-y-auto" style={{ maxHeight: 550 }}>
            <h4 className="font-display font-semibold text-sm text-[#1A1A14] mb-3">Producteurs ({filteredProducers.length})</h4>
            <div className="space-y-3">
              {filteredProducers.map((producer) => (
                <div
                  key={producer.id}
                  onClick={() => setSelectedProducer(producer.id)}
                  className={`p-3 rounded-xl border cursor-pointer transition-all ${selectedProducer === producer.id ? 'border-[#2E7D32] bg-[#E8F5E9]/50' : 'border-[#EEEEEA] hover:border-[#BDBDB5]'}`}
                >
                  <p className="text-sm font-medium text-[#1A1A14]">{producer.name}</p>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-xs text-[#75756B]">{producer.location}</span>
                    <span className="text-xs font-medium" style={{ color: filiereColors[producer.filiere] || '#2E7D32' }}>{producer.filiere}</span>
                  </div>
                  <div className="flex items-center gap-1 mt-1">
                    <Star className="w-3 h-3 text-[#F9A825]" />
                    <span className="text-xs font-medium">{producer.score}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </motion.div>

      {/* Selected Producer Card */}
      {selectedProducer && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white border border-[#EEEEEA] rounded-2xl p-6"
        >
          {(() => {
            const p = producerLocations.find((pr) => pr.id === selectedProducer);
            if (!p) return null;
            return (
              <div className="flex flex-col sm:flex-row items-start gap-4">
                <div className="w-16 h-16 rounded-xl bg-[#E8F5E9] flex items-center justify-center text-[#2E7D32] font-bold text-xl shrink-0">
                  {p.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <h4 className="font-display font-semibold text-lg text-[#1A1A14]">{p.name}</h4>
                  <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-[#75756B]">
                    <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {p.location}</span>
                    <span className="flex items-center gap-1"><Star className="w-4 h-4 text-[#F9A825]" /> {p.score}/100</span>
                    <span className="px-2 py-0.5 rounded-full text-xs font-medium" style={{ background: filiereColors[p.filiere] + '20', color: filiereColors[p.filiere] }}>{p.filiere}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Link to="/messages" className="flex items-center gap-2 px-4 py-2 bg-[#1565C0] text-white rounded-xl text-sm font-medium hover:bg-[#0D47A1] transition-colors">
                    <Send className="w-4 h-4" /> Contacter
                  </Link>
                  <button className="flex items-center gap-2 px-4 py-2 bg-[#E8F5E9] text-[#2E7D32] rounded-xl text-sm font-medium hover:bg-[#2E7D32] hover:text-white transition-colors">
                    <Heart className="w-4 h-4" /> Favoris
                  </button>
                </div>
              </div>
            );
          })()}
        </motion.div>
      )}
    </motion.div>
  );
}

/* ──────────────────────── TAB 3: FAVORITES ──────────────────────── */
function FavoritesTab() {
  const [notes, setNotes] = useState<Record<string, string>>({});

  return (
    <motion.div variants={staggerContainer} initial="initial" animate="animate" className="space-y-8">
      {/* Favorites Grid */}
      <motion.div variants={staggerChild}>
        <h3 className="font-display font-semibold text-xl text-[#1A1A14] mb-1">Producteurs favoris</h3>
        <p className="text-sm text-[#75756B] mb-4">{favoriteProducers.length} producteurs dans votre réseau</p>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {favoriteProducers.map((producer) => (
            <motion.div
              key={producer.id}
              variants={staggerChild}
              whileHover={{ y: -4, boxShadow: '0 8px 32px rgba(0,0,0,0.12)' }}
              transition={{ duration: 0.2 }}
              className="bg-white border border-[#EEEEEA] rounded-2xl overflow-hidden"
            >
              {/* Header */}
              <div className="h-[100px] bg-gradient-to-br from-[#1B5E20] to-[#2E7D32] relative">
                <div className="absolute -bottom-6 left-4 w-14 h-14 rounded-xl bg-white shadow-md flex items-center justify-center text-[#2E7D32] font-bold text-xl border-2 border-white">
                  {producer.name.charAt(0)}
                </div>
              </div>
              <div className="pt-8 pb-4 px-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-semibold text-[#1A1A14]">{producer.name}</p>
                    <div className="flex items-center gap-1 text-xs text-[#75756B] mt-0.5">
                      <MapPin className="w-3 h-3" /> {producer.location}
                    </div>
                  </div>
                  <span className="px-2 py-0.5 bg-[#E8F5E9] text-[#2E7D32] rounded-full text-xs font-medium">
                    {producer.filieres[0]}
                  </span>
                </div>

                {/* Reliability Bar */}
                <div className="mt-3">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-[#75756B]">Reliability Score</span>
                    <span className="font-semibold text-[#1A1A14]">{producer.reliabilityScore}/100</span>
                  </div>
                  <div className="h-2 bg-[#EEEEEA] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${producer.reliabilityScore}%`, background: producer.reliabilityScore >= 90 ? '#2E7D32' : producer.reliabilityScore >= 80 ? '#F9A825' : '#D32F2F' }}
                    />
                  </div>
                </div>

                {/* Stats */}
                <div className="flex items-center gap-4 mt-3 text-xs text-[#75756B]">
                  <span>{producer.ordersCount} commandes</span>
                  <span>{producer.totalSpent.toLocaleString()} FCFA</span>
                  <span>{producer.lastOrder}</span>
                </div>

                {/* Notes */}
                <textarea
                  value={notes[producer.id] || ''}
                  onChange={(e) => setNotes((prev) => ({ ...prev, [producer.id]: e.target.value }))}
                  placeholder="Ajouter une note..."
                  className="mt-3 w-full px-3 py-2 text-xs bg-[#FAFAF5] border border-[#EEEEEA] rounded-lg text-[#42423A] placeholder:text-[#BDBDB5] focus:outline-none focus:border-[#2E7D32] resize-none"
                  rows={2}
                />

                {/* Actions */}
                <div className="flex gap-2 mt-3">
                  <Link to="/marketplace" className="flex-1 py-2 text-center text-sm font-medium bg-[#2E7D32] text-white rounded-xl hover:bg-[#1B5E20] transition-colors">
                    Commander
                  </Link>
                  <Link to="/messages" className="flex-1 py-2 text-center text-sm font-medium bg-[#E3F2FD] text-[#1565C0] rounded-xl hover:bg-[#1565C0] hover:text-white transition-colors">
                    Message
                  </Link>
                  <button className="px-3 py-2 text-[#D32F2F] hover:bg-[#FFEBEE] rounded-xl transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Regular Partners Table */}
      <motion.div variants={staggerChild}>
        <h3 className="font-display font-semibold text-xl text-[#1A1A14] mb-4">Partenaires réguliers</h3>
        <div className="bg-white border border-[#EEEEEA] rounded-2xl overflow-hidden overflow-x-auto">
          <table className="w-full min-w-[700px]">
            <thead>
              <tr className="bg-[#F5F5F0]">
                {['Producteur', 'Type', 'Produits achetés', 'Total dépensé', 'Dernière commande', 'Reliability', 'Actions'].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[#75756B]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {partnerProducers.map((p) => (
                <tr key={p.name} className="border-t border-[#EEEEEA] hover:bg-[#E8F5E9]/30 transition-colors">
                  <td className="px-4 py-3">
                    <span className="text-sm font-medium text-[#1A1A14]">{p.name}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-0.5 bg-[#E8F5E9] text-[#2E7D32] rounded-full text-xs font-medium">{p.type}</span>
                  </td>
                  <td className="px-4 py-3 text-sm text-[#75756B]">{p.products}</td>
                  <td className="px-4 py-3 font-mono text-sm text-[#1A1A14]">{p.totalSpent.toLocaleString()} FCFA</td>
                  <td className="px-4 py-3 text-sm text-[#75756B]">{p.lastOrder}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-[#F9A825]" />
                      <span className="text-sm font-medium">{p.reliability}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      <Link to="/marketplace" className="p-1.5 text-[#2E7D32] hover:bg-[#E8F5E9] rounded-lg transition-colors" title="Commander">
                        <ShoppingCart className="w-4 h-4" />
                      </Link>
                      <Link to="/messages" className="p-1.5 text-[#1565C0] hover:bg-[#E3F2FD] rounded-lg transition-colors" title="Message">
                        <MessageCircle className="w-4 h-4" />
                      </Link>
                      <button className="p-1.5 text-[#D32F2F] hover:bg-[#FFEBEE] rounded-lg transition-colors" title="Retirer">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ──────────────────────── TAB 4: ANALYTICS ──────────────────────── */
function AnalyticsTab() {
  const [purchasePrice, setPurchasePrice] = useState(1000);
  const [resalePrice, setResalePrice] = useState(1500);
  const [quantity, setQuantity] = useState(100);
  const [transportCost, setTransportCost] = useState(50000);
  const commissionRate = 0.035;

  const marginTotal = (resalePrice - purchasePrice) * quantity - transportCost;
  const commission = marginTotal * commissionRate;
  const netMargin = marginTotal - commission;
  const marginPercent = resalePrice > 0 ? ((netMargin / (purchasePrice * quantity + transportCost)) * 100) : 0;

  return (
    <motion.div variants={staggerContainer} initial="initial" animate="animate" className="space-y-6">
      {/* Spending Area Chart */}
      <motion.div variants={staggerChild} className="bg-white border border-[#EEEEEA] rounded-2xl p-6">
        <h3 className="font-display font-semibold text-lg text-[#1A1A14] mb-4">Dépenses sur 6 mois</h3>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={spendingData}>
            <defs>
              <linearGradient id="spendingGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#1565C0" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#1565C0" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#EEEEEA" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#75756B' }} axisLine={{ stroke: '#EEEEEA' }} />
            <YAxis tick={{ fontSize: 12, fill: '#75756B' }} axisLine={{ stroke: '#EEEEEA' }} tickFormatter={(v) => `${(v / 1000000).toFixed(0)}M`} />
            <Tooltip
              contentStyle={{ background: '#fff', border: '1px solid #EEEEEA', borderRadius: '10px', fontSize: '13px' }}
              formatter={(value: number) => [`${value.toLocaleString()} FCFA`, 'Montant']}
            />
            <Area type="monotone" dataKey="amount" stroke="#1565C0" strokeWidth={2} fill="url(#spendingGrad)" dot={{ fill: '#1565C0', r: 4, strokeWidth: 2, stroke: '#fff' }} />
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Pie Chart */}
        <motion.div variants={staggerChild} className="bg-white border border-[#EEEEEA] rounded-2xl p-6">
          <h3 className="font-display font-semibold text-lg text-[#1A1A14] mb-4">Répartition par catégorie</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={categoryData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={3} dataKey="value">
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => `${value.toLocaleString()} FCFA`} />
              <Legend verticalAlign="bottom" iconSize={10} iconType="circle" formatter={(value) => <span className="text-xs text-[#75756B]">{value}</span>} />
            </PieChart>
          </ResponsiveContainer>
          <p className="text-center font-mono text-lg font-medium text-[#1A1A14] -mt-6">
            Total: {categoryData.reduce((a, c) => a + c.value, 0).toLocaleString()} FCFA
          </p>
        </motion.div>

        {/* Savings Analysis */}
        <motion.div variants={staggerChild} className="bg-white border border-[#EEEEEA] rounded-2xl p-6">
          <h3 className="font-display font-semibold text-lg text-[#1A1A14] mb-4">Économies vs canal traditionnel</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={savingsComparison} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#EEEEEA" />
              <XAxis type="number" tick={{ fontSize: 12, fill: '#75756B' }} tickFormatter={(v) => `${(v / 1000000).toFixed(0)}M`} />
              <YAxis dataKey="category" type="category" tick={{ fontSize: 11, fill: '#75756B' }} width={80} />
              <Tooltip formatter={(value: number) => `${value.toLocaleString()} FCFA`} />
              <Legend formatter={(value) => <span className="text-xs text-[#75756B]">{value}</span>} />
              <Bar dataKey="traditional" name="Avant AgriLink" fill="#BDBDB5" radius={[0, 4, 4, 0]} />
              <Bar dataKey="agrilink" name="Avec AgriLink" fill="#2E7D32" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-3 text-center">
            <p className="font-display font-bold text-3xl text-[#2E7D32]">28%</p>
            <p className="text-sm text-[#75756B]">d&apos;économies en moyenne</p>
          </div>
        </motion.div>
      </div>

      {/* Top Producers Bar Chart */}
      <motion.div variants={staggerChild} className="bg-white border border-[#EEEEEA] rounded-2xl p-6">
        <h3 className="font-display font-semibold text-lg text-[#1A1A14] mb-4">Top producteurs</h3>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={topProducers} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="#EEEEEA" />
            <XAxis type="number" tick={{ fontSize: 12, fill: '#75756B' }} tickFormatter={(v) => `${(v / 1000000).toFixed(0)}M`} />
            <YAxis dataKey="name" type="category" tick={{ fontSize: 11, fill: '#75756B' }} width={180} />
            <Tooltip formatter={(value: number) => `${value.toLocaleString()} FCFA`} />
            <Bar dataKey="spent" fill="#2E7D32" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Margin Estimator */}
      <motion.div variants={staggerChild} className="bg-white border border-[#EEEEEA] rounded-2xl p-6">
        <div className="flex items-center gap-2 mb-4">
          <Calculator className="w-5 h-5 text-[#2E7D32]" />
          <h3 className="font-display font-semibold text-lg text-[#1A1A14]">Estimateur de marge</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="text-xs font-semibold text-[#75756B] mb-1.5 block">Prix d&apos;achat unitaire (FCFA)</label>
            <input
              type="number"
              value={purchasePrice}
              onChange={(e) => setPurchasePrice(Number(e.target.value))}
              className="w-full px-3 py-2.5 bg-[#FAFAF5] border border-[#EEEEEA] rounded-xl text-sm text-[#42423A] focus:outline-none focus:border-[#2E7D32]"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-[#75756B] mb-1.5 block">Prix de revente unitaire (FCFA)</label>
            <input
              type="number"
              value={resalePrice}
              onChange={(e) => setResalePrice(Number(e.target.value))}
              className="w-full px-3 py-2.5 bg-[#FAFAF5] border border-[#EEEEEA] rounded-xl text-sm text-[#42423A] focus:outline-none focus:border-[#2E7D32]"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-[#75756B] mb-1.5 block">Quantité</label>
            <input
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              className="w-full px-3 py-2.5 bg-[#FAFAF5] border border-[#EEEEEA] rounded-xl text-sm text-[#42423A] focus:outline-none focus:border-[#2E7D32]"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-[#75756B] mb-1.5 block">Transport (FCFA)</label>
            <input
              type="number"
              value={transportCost}
              onChange={(e) => setTransportCost(Number(e.target.value))}
              className="w-full px-3 py-2.5 bg-[#FAFAF5] border border-[#EEEEEA] rounded-xl text-sm text-[#42423A] focus:outline-none focus:border-[#2E7D32]"
            />
          </div>
        </div>
        <div className="mt-6 p-4 bg-[#E8F5E9] rounded-xl text-center">
          <p className="text-sm text-[#75756B]">Marge estimée</p>
          <p className="font-mono text-3xl font-bold text-[#2E7D32] mt-1">{netMargin.toLocaleString()} FCFA</p>
          <p className="text-sm font-medium text-[#388E3C] mt-1">{marginPercent.toFixed(1)}% de marge nette (commission {commissionRate * 100}% incluse)</p>
        </div>
      </motion.div>

      {/* Export Buttons */}
      <motion.div variants={staggerChild} className="flex flex-wrap gap-3">
        <button className="flex items-center gap-2 px-5 py-2.5 bg-[#2E7D32] text-white rounded-xl text-sm font-medium hover:bg-[#1B5E20] transition-colors">
          <Download className="w-4 h-4" /> Exporter Excel
        </button>
        <button className="flex items-center gap-2 px-5 py-2.5 bg-white border border-[#EEEEEA] text-[#42423A] rounded-xl text-sm font-medium hover:bg-[#F5F5F0] transition-colors">
          <Download className="w-4 h-4" /> Exporter PDF
        </button>
      </motion.div>
    </motion.div>
  );
}

/* ──────────────────────── MAIN COMPONENT ──────────────────────── */
const tabs = [
  { id: 'overview', label: 'Vue d\'ensemble', icon: LayoutDashboard },
  { id: 'map', label: 'Carte des Producteurs', icon: MapIcon },
  { id: 'favorites', label: 'Favoris & Partenaires', icon: Heart },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
];

export default function DistributorDashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  const tabContent = useCallback(() => {
    switch (activeTab) {
      case 'overview': return <OverviewTab />;
      case 'map': return <ProducerMapTab />;
      case 'favorites': return <FavoritesTab />;
      case 'analytics': return <AnalyticsTab />;
      default: return <OverviewTab />;
    }
  }, [activeTab]);

  return (
    <DashboardShell
      role="distributor"
      activeTab={activeTab}
      onTabChange={setActiveTab}
      tabs={tabs}
      pageTitle="Tableau de bord distributeur"
    >
      {tabContent()}
    </DashboardShell>
  );
}
