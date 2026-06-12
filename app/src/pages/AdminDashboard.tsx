import { useState, useMemo, useCallback } from 'react';
import { Link } from 'react-router';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Users,
  ClipboardCheck,
  Flag,
  BarChart3,
  CreditCard,
  Settings,
  TrendingUp,
  TrendingDown,
  Search,
  Eye,
  Pencil,
  Lock,
  Unlock,
  Trash2,
  Send,
  CheckCircle,
  XCircle,
  HelpCircle,
  Star,
  AlertTriangle,
  ChevronDown,
  Download,
  Plus,
  MessageSquare,
  Shield,
  Clock,
  Activity,
  DollarSign,
  Percent,
  Sliders,
  Globe,
  Package,
} from 'lucide-react';
import { MapContainer, TileLayer, CircleMarker, Tooltip as LeafletTooltip } from 'react-leaflet';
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
  LineChart,
  Line,
  ComposedChart,
} from 'recharts';
import DashboardShell from '@/components/dashboard/DashboardShell';
// Using local mock data for admin dashboard
import 'leaflet/dist/leaflet.css';

/* ──────────────────────── ANIMATION VARIANTS ──────────────────────── */
const staggerContainer = {
  animate: { transition: { staggerChildren: 0.08 } },
};

const staggerChild = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
};

/* ──────────────────────── MOCK DATA ──────────────────────── */
const adminStats = [
  { label: 'Utilisateurs totaux', value: '2 185', icon: Users, trend: '+124 ce mois', up: true, color: '#2E7D32' },
  { label: 'Transactions aujourd\'hui', value: '1 200', icon: Activity, trend: '+14%', up: true, color: '#1565C0' },
  { label: 'Revenus plateforme', value: '5.4M FCFA', icon: DollarSign, trend: '+18%', up: true, color: '#6A1B9A' },
  { label: 'Producteurs en attente', value: '12', icon: Clock, trend: '3 urgents', up: false, color: '#EF6C00' },
  { label: 'Litiges actifs', value: '3', icon: AlertTriangle, trend: '-2 cette semaine', up: true, color: '#D32F2F' },
  { label: 'Taux de satisfaction', value: '94.7%', icon: Star, trend: '+0.5%', up: true, color: '#388E3C' },
];

const revenueData = [
  { month: 'Jan', revenue: 45000000, commission: 1575000 },
  { month: 'Fev', revenue: 62000000, commission: 2170000 },
  { month: 'Mar', revenue: 85000000, commission: 2975000 },
  { month: 'Avr', revenue: 110000000, commission: 3850000 },
  { month: 'Mai', revenue: 142000000, commission: 4970000 },
  { month: 'Juin', revenue: 168000000, commission: 5880000 },
];

const transactionVolumeData = [
  { month: 'Jan', count: 820, volume: 45 },
  { month: 'Fev', count: 940, volume: 62 },
  { month: 'Mar', count: 1080, volume: 85 },
  { month: 'Avr', count: 1250, volume: 110 },
  { month: 'Mai', count: 1400, volume: 142 },
  { month: 'Juin', count: 1200, volume: 168 },
];

const PackageIcon = Package;

const activityFeed = [
  { icon: PackageIcon, text: 'Jean K. (producteur) a publié un nouveau produit', time: '2 min', color: '#2E7D32' },
  { icon: CheckCircle, text: 'CMD-2026-0124 confirmée — 3.2M FCFA', time: '15 min', color: '#388E3C' },
  { icon: Users, text: 'Nouvel inscrit : Ferme de Ngaoundéré', time: '32 min', color: '#1565C0' },
  { icon: Shield, text: 'Litige résolu : CMD-2026-0098', time: '1h', color: '#6A1B9A' },
  { icon: DollarSign, text: 'Paiement reçu : 450 000 FCFA (MTN MoMo)', time: '2h', color: '#EF6C00' },
  { icon: Star, text: 'Nouvel avis 5★ de Comafrique Distribution', time: '3h', color: '#F9A825' },
];

const cameroonRegions = [
  { name: 'Centre', lat: 4.0, lng: 11.5, activity: 95, producers: 342 },
  { name: 'Littoral', lat: 4.05, lng: 9.7, activity: 88, producers: 298 },
  { name: 'Ouest', lat: 5.45, lng: 10.4, activity: 72, producers: 156 },
  { name: 'Nord-Ouest', lat: 6.0, lng: 10.0, activity: 58, producers: 124 },
  { name: 'Nord', lat: 9.3, lng: 13.4, activity: 42, producers: 89 },
  { name: 'Extrême-Nord', lat: 10.6, lng: 14.3, activity: 35, producers: 67 },
  { name: 'Sud', lat: 2.8, lng: 11.5, activity: 30, producers: 45 },
  { name: 'Est', lat: 4.6, lng: 13.7, activity: 25, producers: 38 },
  { name: 'Adamaoua', lat: 7.3, lng: 13.6, activity: 20, producers: 26 },
  { name: 'Sud-Ouest', lat: 4.15, lng: 9.25, activity: 22, producers: 31 },
];

const allUsers = [
  { id: 1, name: 'Jean Kouam', email: 'jean.k@email.cm', role: 'Producteur', location: 'Bafoussam, Ouest', status: 'active', kyc: 'verified', registered: '2025-03-15', lastLogin: '2026-06-03', orders: 24, avatar: 'JK' },
  { id: 2, name: 'Marie Tchinda', email: 'marie.t@email.cm', role: 'Distributeur', location: 'Douala, Littoral', status: 'active', kyc: 'verified', registered: '2025-01-20', lastLogin: '2026-06-03', orders: 56, avatar: 'MT' },
  { id: 3, name: 'Ibrahim Moussa', email: 'ibrahim.m@email.cm', role: 'Producteur', location: 'Garoua, Nord', status: 'pending', kyc: 'pending', registered: '2026-06-01', lastLogin: '2026-06-01', orders: 0, avatar: 'IM' },
  { id: 4, name: 'Grace Nkeng', email: 'grace.n@email.cm', role: 'Distributeur', location: 'Yaoundé, Centre', status: 'active', kyc: 'verified', registered: '2024-11-10', lastLogin: '2026-06-02', orders: 38, avatar: 'GN' },
  { id: 5, name: 'Paul Biya Jr.', email: 'paul.b@email.cm', role: 'Admin', location: 'Yaoundé, Centre', status: 'active', kyc: 'verified', registered: '2024-01-05', lastLogin: '2026-06-03', orders: 0, avatar: 'PB' },
  { id: 6, name: 'Coopérative du Haut-Nkam', email: 'contact@chn.cm', role: 'Producteur', location: 'Bafoussam, Ouest', status: 'blocked', kyc: 'rejected', registered: '2025-06-20', lastLogin: '2025-08-15', orders: 3, avatar: 'CH' },
  { id: 7, name: 'Fatima Ali', email: 'fatima.a@email.cm', role: 'Producteur', location: 'Maroua, Extrême-Nord', status: 'active', kyc: 'verified', registered: '2025-04-12', lastLogin: '2026-06-01', orders: 12, avatar: 'FA' },
  { id: 8, name: 'Super U Cameroun', email: 'achats@superu.cm', role: 'Distributeur', location: 'Yaoundé, Centre', status: 'active', kyc: 'verified', registered: '2024-06-01', lastLogin: '2026-06-03', orders: 89, avatar: 'SU' },
  { id: 9, name: 'Ahmadou Danjuma', email: 'ahmadou.d@email.cm', role: 'Producteur', location: 'Ngaoundéré, Adamaoua', status: 'pending', kyc: 'pending', registered: '2026-05-28', lastLogin: '2026-05-30', orders: 0, avatar: 'AD' },
  { id: 10, name: 'ChocoCam Industries', email: 'info@chococam.cm', role: 'Distributeur', location: 'Douala, Littoral', status: 'active', kyc: 'verified', registered: '2024-09-15', lastLogin: '2026-06-03', orders: 67, avatar: 'CC' },
];

const kycQueue = [
  { id: 1, name: 'Coopérative du Wouri', type: 'Coopérative', location: 'Douala', certifications: ['Bio', 'Fair Trade'], documents: 4, date: '2026-06-01', status: 'pending' },
  { id: 2, name: 'Ferme de Ngaoundéré', type: 'Ferme', location: 'Ngaoundéré', certifications: ['ISO 22000'], documents: 3, date: '2026-05-30', status: 'pending' },
  { id: 3, name: 'Ahmadou Danjuma', type: 'Individuel', location: 'Ngaoundéré', certifications: [], documents: 2, date: '2026-05-28', status: 'pending' },
  { id: 4, name: 'Les Vergers du Mayo', type: 'SARL', location: 'Guider', certifications: ['Bio'], documents: 5, date: '2026-05-25', status: 'pending' },
  { id: 5, name: 'Coopérative Maraîchère de Bertoua', type: 'Coopérative', location: 'Bertoua', certifications: [], documents: 3, date: '2026-05-20', status: 'pending' },
  { id: 6, name: 'Sarah Njobdi', type: 'Individuel', location: 'Bamenda', certifications: ['Bio'], documents: 4, date: '2026-05-18', status: 'pending' },
];

const flaggedProducts = [
  { id: 1, name: 'Café robusta non torréfié', producer: 'Coop. du Haut-Penja', reason: 'Photo trompeuse', reportedBy: 'Comafrique', date: '2026-06-01', severity: 'medium' },
  { id: 2, name: 'Huile de palme raffinée', producer: 'Huilerie du Cameroun', reason: 'Prix incorrect', reportedBy: 'Super U', date: '2026-05-30', severity: 'high' },
  { id: 3, name: 'Mangue Kent', producer: 'Les Vergers de Bafoussam', reason: 'Stock mensonger', reportedBy: 'MBOA Trade', date: '2026-05-28', severity: 'high' },
  { id: 4, name: 'Riz IR64', producer: 'Coop. Rizicole de Yagoua', reason: 'Contrefaçon', reportedBy: 'Soforcem', date: '2026-05-25', severity: 'critical' },
  { id: 5, name: 'Gingembre sec', producer: 'Coop. des Epices', reason: 'Autre', reportedBy: 'BioAfrique', date: '2026-05-20', severity: 'low' },
  { id: 6, name: 'Poulet de chair', producer: 'Ferme Avicole Nkono', reason: 'Photo trompeuse', reportedBy: 'Transgabon', date: '2026-05-18', severity: 'medium' },
  { id: 7, name: 'Banane plantain', producer: 'Plantations du Moungo', reason: 'Prix incorrect', reportedBy: 'Coop. du Nord', date: '2026-05-15', severity: 'medium' },
];

const disputes = [
  { id: 'DISP-2026-0042', orderId: 'CMD-2026-0098', parties: 'Coop. Café du Haut-Penja vs Comafrique', amount: 1250000, reason: 'Qualité non conforme', status: 'open', severity: 'high', date: '2026-05-28' },
  { id: 'DISP-2026-0039', orderId: 'CMD-2026-0087', parties: 'Ferme Avicole Nkono vs Super U', amount: 875000, reason: 'Livraison en retard', status: 'mediation', severity: 'medium', date: '2026-05-25' },
  { id: 'DISP-2026-0035', orderId: 'CMD-2026-0075', parties: 'Huilerie du Cameroun vs ChocoCam', amount: 2100000, reason: 'Quantité incorrecte', status: 'open', severity: 'critical', date: '2026-05-20' },
];

const userGrowthData = [
  { month: 'Juil', producers: 980, distributors: 620 },
  { month: 'Août', producers: 1020, distributors: 650 },
  { month: 'Sep', producers: 1060, distributors: 680 },
  { month: 'Oct', producers: 1100, distributors: 710 },
  { month: 'Nov', producers: 1140, distributors: 740 },
  { month: 'Déc', producers: 1160, distributors: 770 },
  { month: 'Jan', producers: 1180, distributors: 790 },
  { month: 'Fev', producers: 1200, distributors: 810 },
  { month: 'Mar', producers: 1210, distributors: 830 },
  { month: 'Avr', producers: 1230, distributors: 840 },
  { month: 'Mai', producers: 1240, distributors: 850 },
  { month: 'Juin', producers: 1247, distributors: 856 },
];

const categoryBreakdown = [
  { name: 'Céréales', value: 22, color: '#2E7D32' },
  { name: 'Fruits', value: 18, color: '#1565C0' },
  { name: 'Cultures de rente', value: 15, color: '#6A1B9A' },
  { name: 'Tubercules', value: 14, color: '#F9A825' },
  { name: 'Élevage', value: 12, color: '#EF6C00' },
  { name: 'Légumes', value: 10, color: '#388E3C' },
  { name: 'Épices', value: 5, color: '#D32F2F' },
  { name: 'Autres', value: 4, color: '#75756B' },
];

const topProducersRevenue = [
  { rank: 1, name: 'SCC', fullName: 'Société des Cultures de la Sanaga', revenue: 48000000, orders: 156, commission: 1680000 },
  { rank: 2, name: 'SPL', fullName: 'Plantations du Moungo', revenue: 35000000, orders: 128, commission: 1225000 },
  { rank: 3, name: 'CHN', fullName: 'Coop. Café du Haut-Penja', revenue: 28000000, orders: 98, commission: 980000 },
  { rank: 4, name: 'FCM', fullName: 'Ferme Avicole Nkono', revenue: 25000000, orders: 89, commission: 875000 },
  { rank: 5, name: 'Mbanga', fullName: 'Cacaoyères de Mbanga', revenue: 22000000, orders: 76, commission: 770000 },
];

const payoutData = [
  { id: 1, producer: 'Coop. Café du Haut-Penja', amount: 2850000, status: 'pending', date: '2026-06-03' },
  { id: 2, producer: 'Plantations du Moungo', amount: 4200000, status: 'processed', date: '2026-06-02' },
  { id: 3, producer: 'Ferme Avicole Nkono', amount: 1750000, status: 'pending', date: '2026-06-01' },
  { id: 4, producer: 'Société des Cultures de la Sanaga', amount: 3100000, status: 'processed', date: '2026-05-30' },
  { id: 5, producer: 'Cacaoyères de Mbanga', amount: 2250000, status: 'pending', date: '2026-05-28' },
  { id: 6, producer: 'Coop. des Epices de l\'Ouest', amount: 980000, status: 'processed', date: '2026-05-25' },
];

const revenueBySource = [
  { name: 'Commissions', value: 65, color: '#2E7D32' },
  { name: 'Abonnements', value: 20, color: '#1565C0' },
  { name: 'Contrats', value: 10, color: '#6A1B9A' },
  { name: 'Services', value: 5, color: '#F9A825' },
];

const filiereCategories = [
  { id: 1, name: 'Café', subcategories: ['Arabica', 'Robusta', 'Café biologique'], count: 124 },
  { id: 2, name: 'Cacao', subcategories: ['Fermenté', 'Non fermenté', 'Cru'], count: 98 },
  { id: 3, name: 'Céréales', subcategories: ['Maïs', 'Riz', 'Sorgho', 'Millet'], count: 156 },
  { id: 4, name: 'Fruits', subcategories: ['Mangue', 'Ananas', 'Papaye', 'Avocat', 'Banane'], count: 203 },
  { id: 5, name: 'Légumes', subcategories: ['Tomate', 'Oignon', 'Poivron', 'Aubergine'], count: 178 },
  { id: 6, name: 'Tubercules', subcategories: ['Igname', 'Manioc', 'Patate douce', 'Macabo'], count: 134 },
  { id: 7, name: 'Élevage', subcategories: ['Volaille', 'Porc', 'Bovin', 'Caprin'], count: 89 },
  { id: 8, name: 'Pêche', subcategories: ['Tilapia', 'Silure', 'Crevettes', 'Sardine'], count: 45 },
  { id: 9, name: 'Épices', subcategories: ['Gingembre', 'Curcuma', 'Piment', 'Poivre'], count: 67 },
  { id: 10, name: 'Huiles', subcategories: ['Huile de palme', 'Huile d\'arachide', 'Huile de soja'], count: 54 },
  { id: 11, name: 'Transformation', subcategories: ['Farine', 'Semoule', 'Jus', 'Confiture'], count: 72 },
];

const geographicZones = [
  { region: 'Adamawa', cities: ['Ngaoundéré', 'Meiganga', 'Tibati'], producers: 26 },
  { region: 'Centre', cities: ['Yaoundé', 'Mbalmayo', 'Obala', 'Ntui'], producers: 342 },
  { region: 'East', cities: ['Bertoua', 'Abong-Mbang', 'Yokadouma'], producers: 38 },
  { region: 'Far North', cities: ['Maroua', 'Kousséri', 'Mora', 'Yagoua'], producers: 67 },
  { region: 'Littoral', cities: ['Douala', 'Nkongsamba', 'Edéa', 'Loum'], producers: 298 },
  { region: 'North', cities: ['Garoua', 'Guider', 'Pitoa', 'Poli'], producers: 89 },
  { region: 'Northwest', cities: ['Bamenda', 'Bafut', 'Kumbo', 'Wum'], producers: 124 },
  { region: 'West', cities: ['Bafoussam', 'Foumban', 'Dschang', 'Bafang'], producers: 156 },
  { region: 'South', cities: ['Ebolowa', 'Kribi', 'Sangmélima'], producers: 45 },
  { region: 'Southwest', cities: ['Buéa', 'Limbé', 'Kumba', 'Mamfe'], producers: 31 },
];

/* ──────────────────────── STATUS BADGE ──────────────────────── */
function StatusBadge({ status }: { status: string }) {
  const config: Record<string, { bg: string; color: string; label: string }> = {
    active: { bg: '#E8F5E9', color: '#2E7D32', label: 'Actif' },
    pending: { bg: '#FFF8E1', color: '#F9A825', label: 'En attente' },
    blocked: { bg: '#FFEBEE', color: '#D32F2F', label: 'Bloqué' },
    suspended: { bg: '#FFF8E1', color: '#EF6C00', label: 'Suspendu' },
    verified: { bg: '#E8F5E9', color: '#2E7D32', label: 'Vérifié' },
    rejected: { bg: '#FFEBEE', color: '#D32F2F', label: 'Rejeté' },
    open: { bg: '#FFEBEE', color: '#D32F2F', label: 'Ouvert' },
    mediation: { bg: '#E3F2FD', color: '#1565C0', label: 'Médiation' },
    resolved: { bg: '#E8F5E9', color: '#2E7D32', label: 'Résolu' },
    processed: { bg: '#E8F5E9', color: '#2E7D32', label: 'Payé' },
  };
  const c = config[status] || { bg: '#F5F5F0', color: '#75756B', label: status };
  return <span className="px-2.5 py-1 rounded-full text-xs font-semibold" style={{ background: c.bg, color: c.color }}>{c.label}</span>;
}

function SeverityBadge({ severity }: { severity: string }) {
  const config: Record<string, { color: string; label: string }> = {
    low: { color: '#388E3C', label: 'Faible' },
    medium: { color: '#F9A825', label: 'Moyen' },
    high: { color: '#EF6C00', label: 'Élevé' },
    critical: { color: '#D32F2F', label: 'Critique' },
  };
  const c = config[severity] || { color: '#75756B', label: severity };
  return (
    <span className="flex items-center gap-1 text-xs font-semibold" style={{ color: c.color }}>
      <AlertTriangle className="w-3.5 h-3.5" />
      {c.label}
    </span>
  );
}

/* ──────────────────────── TAB 1: OVERVIEW ──────────────────────── */
function AdminOverviewTab() {
  return (
    <motion.div variants={staggerContainer} initial="initial" animate="animate" className="space-y-6">
      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {adminStats.map((stat) => (
          <motion.div
            key={stat.label}
            variants={staggerChild}
            className="bg-white border border-[#EEEEEA] rounded-2xl p-5"
          >
            <div className="flex items-start justify-between">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: stat.color + '15' }}>
                <stat.icon className="w-6 h-6" style={{ color: stat.color }} />
              </div>
              <span className={`flex items-center gap-1 text-xs font-semibold ${stat.up ? 'text-[#388E3C]' : 'text-[#EF6C00]'}`}>
                {stat.up ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                {stat.trend}
              </span>
            </div>
            <p className="mt-4 font-mono text-2xl font-medium text-[#1A1A14]">{stat.value}</p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#75756B]">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <motion.div variants={staggerChild} className="xl:col-span-2 bg-white border border-[#EEEEEA] rounded-2xl p-6">
          <h3 className="font-display font-semibold text-lg text-[#1A1A14] mb-4">Revenus plateforme (6 mois)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="adminRevGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1565C0" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#1565C0" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#EEEEEA" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#75756B' }} axisLine={{ stroke: '#EEEEEA' }} />
              <YAxis tick={{ fontSize: 12, fill: '#75756B' }} axisLine={{ stroke: '#EEEEEA' }} tickFormatter={(v) => `${(v / 1000000).toFixed(0)}M`} />
              <Tooltip contentStyle={{ background: '#fff', border: '1px solid #EEEEEA', borderRadius: '10px', fontSize: '13px' }} formatter={(value: number) => [`${value.toLocaleString()} FCFA`, 'Revenus']} />
              <Area type="monotone" dataKey="revenue" stroke="#1565C0" strokeWidth={2} fill="url(#adminRevGrad)" dot={{ fill: '#1565C0', r: 4, strokeWidth: 2, stroke: '#fff' }} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Transaction Volume */}
        <motion.div variants={staggerChild} className="bg-white border border-[#EEEEEA] rounded-2xl p-6">
          <h3 className="font-display font-semibold text-lg text-[#1A1A14] mb-4">Volume de transactions</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={transactionVolumeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#EEEEEA" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#75756B' }} axisLine={{ stroke: '#EEEEEA' }} />
              <YAxis tick={{ fontSize: 12, fill: '#75756B' }} axisLine={{ stroke: '#EEEEEA' }} />
              <Tooltip contentStyle={{ background: '#fff', border: '1px solid #EEEEEA', borderRadius: '10px', fontSize: '13px' }} />
              <Bar dataKey="count" fill="#2E7D32" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Pending Actions */}
        <motion.div variants={staggerChild} className="bg-white border border-[#EEEEEA] rounded-2xl p-6">
          <h3 className="font-display font-semibold text-lg text-[#1A1A14] mb-4">Actions en attente</h3>
          <div className="space-y-3">
            {[
              { text: '12 comptes en attente de validation', badge: { label: 'Urgent', color: '#F9A825', bg: '#FFF8E1' }, action: 'Gérer', tab: 'validation' },
              { text: '3 litiges à résoudre', badge: { label: 'Critique', color: '#D32F2F', bg: '#FFEBEE' }, action: 'Voir', tab: 'moderation' },
              { text: '7 produits signalés', badge: { label: 'A modérer', color: '#F9A825', bg: '#FFF8E1' }, action: 'Modérer', tab: 'moderation' },
              { text: '2 retraits à approuver', badge: { label: 'Info', color: '#1565C0', bg: '#E3F2FD' }, action: 'Traiter', tab: 'finances' },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-[#FAFAF5] rounded-xl">
                <div className="flex items-center gap-3">
                  <span className="px-2.5 py-1 rounded-full text-xs font-semibold" style={{ background: item.badge.bg, color: item.badge.color }}>
                    {item.badge.label}
                  </span>
                  <span className="text-sm text-[#42423A]">{item.text}</span>
                </div>
                <button className="text-sm font-medium text-[#2E7D32] hover:underline">{item.action}</button>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Activity Feed */}
        <motion.div variants={staggerChild} className="bg-white border border-[#EEEEEA] rounded-2xl p-6">
          <h3 className="font-display font-semibold text-lg text-[#1A1A14] mb-4">Activité récente</h3>
          <div className="space-y-4">
            {activityFeed.map((item, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0" style={{ background: item.color + '15' }}>
                  <item.icon className="w-4 h-4" style={{ color: item.color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-[#42423A]">{item.text}</p>
                  <p className="text-xs text-[#BDBDB5] mt-0.5">il y a {item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

/* ──────────────────────── TAB 2: USERS ──────────────────────── */
function UsersTab() {
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedUser, setSelectedUser] = useState<(typeof allUsers)[0] | null>(null);

  const filteredUsers = useMemo(() => {
    return allUsers.filter((u) => {
      if (search && !u.name.toLowerCase().includes(search.toLowerCase()) && !u.email.toLowerCase().includes(search.toLowerCase())) return false;
      if (roleFilter !== 'all' && u.role.toLowerCase() !== roleFilter.toLowerCase()) return false;
      if (statusFilter !== 'all' && u.status !== statusFilter) return false;
      return true;
    });
  }, [search, roleFilter, statusFilter]);

  const roleColors: Record<string, string> = {
    Producteur: '#2E7D32',
    Distributeur: '#1565C0',
    Admin: '#6A1B9A',
  };

  return (
    <motion.div variants={staggerContainer} initial="initial" animate="animate" className="space-y-4">
      {/* Filters */}
      <motion.div variants={staggerChild} className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px] max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#BDBDB5]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher un utilisateur..."
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#EEEEEA] rounded-xl text-sm text-[#42423A] placeholder:text-[#BDBDB5] focus:outline-none focus:border-[#2E7D32]"
          />
        </div>
        <select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)} className="px-3 py-2.5 bg-white border border-[#EEEEEA] rounded-xl text-sm text-[#42423A] focus:outline-none focus:border-[#2E7D32]">
          <option value="all">Tous les rôles</option>
          <option value="producteur">Producteur</option>
          <option value="distributeur">Distributeur</option>
          <option value="admin">Admin</option>
        </select>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-3 py-2.5 bg-white border border-[#EEEEEA] rounded-xl text-sm text-[#42423A] focus:outline-none focus:border-[#2E7D32]">
          <option value="all">Tous les statuts</option>
          <option value="active">Actif</option>
          <option value="pending">En attente</option>
          <option value="blocked">Bloqué</option>
        </select>
        <button className="ml-auto flex items-center gap-2 px-4 py-2.5 bg-white border border-[#EEEEEA] text-[#42423A] rounded-xl text-sm font-medium hover:bg-[#F5F5F0] transition-colors">
          <Plus className="w-4 h-4" /> Ajouter un admin
        </button>
      </motion.div>

      {/* Users Table */}
      <motion.div variants={staggerChild} className="bg-white border border-[#EEEEEA] rounded-2xl overflow-hidden overflow-x-auto">
        <table className="w-full min-w-[800px]">
          <thead>
            <tr className="bg-[#F5F5F0]">
              {['Utilisateur', 'Rôle', 'Localisation', 'Statut', 'Inscription', 'KYC', 'Commandes', 'Actions'].map((h) => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[#75756B]">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((u) => (
              <tr
                key={u.id}
                className={`border-t border-[#EEEEEA] hover:bg-[#E8F5E9]/30 transition-colors ${u.status === 'pending' ? 'bg-[#FFF8E1]/40' : u.status === 'blocked' ? 'bg-[#FFEBEE]/40' : ''}`}
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-xs shrink-0" style={{ background: roleColors[u.role] || '#75756B' }}>
                      {u.avatar}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-[#1A1A14]">{u.name}</p>
                      <p className="text-xs text-[#BDBDB5]">{u.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className="px-2 py-0.5 rounded-full text-xs font-medium" style={{ background: (roleColors[u.role] || '#75756B') + '15', color: roleColors[u.role] || '#75756B' }}>
                    {u.role}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm text-[#75756B]">{u.location}</td>
                <td className="px-4 py-3"><StatusBadge status={u.status} /></td>
                <td className="px-4 py-3 text-sm text-[#75756B]">{u.registered}</td>
                <td className="px-4 py-3"><StatusBadge status={u.kyc} /></td>
                <td className="px-4 py-3 text-sm text-[#1A1A14] font-mono">{u.orders}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1">
                    <button onClick={() => setSelectedUser(u)} className="p-1.5 text-[#1565C0] hover:bg-[#E3F2FD] rounded-lg transition-colors" title="Voir">
                      <Eye className="w-4 h-4" />
                    </button>
                    <button className="p-1.5 text-[#75756B] hover:bg-[#F5F5F0] rounded-lg transition-colors" title="Éditer">
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button className="p-1.5 text-[#D32F2F] hover:bg-[#FFEBEE] rounded-lg transition-colors" title={u.status === 'blocked' ? 'Débloquer' : 'Bloquer'}>
                      {u.status === 'blocked' ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>

      {/* User Detail Drawer */}
      <AnimatePresence>
        {selectedUser && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-[60]"
              onClick={() => setSelectedUser(null)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-[480px] bg-white z-[70] overflow-y-auto"
            >
              <div className="p-6 border-b border-[#EEEEEA] flex items-center justify-between">
                <h3 className="font-display font-semibold text-lg text-[#1A1A14]">Profil utilisateur</h3>
                <button onClick={() => setSelectedUser(null)} className="p-2 hover:bg-[#F5F5F0] rounded-lg transition-colors">
                  <XCircle className="w-5 h-5 text-[#75756B]" />
                </button>
              </div>
              <div className="p-6 space-y-6">
                {/* Profile Header */}
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-white font-bold text-2xl shrink-0" style={{ background: roleColors[selectedUser.role] || '#75756B' }}>
                    {selectedUser.avatar}
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-xl text-[#1A1A14]">{selectedUser.name}</h4>
                    <p className="text-sm text-[#75756B]">{selectedUser.email}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="px-2 py-0.5 rounded-full text-xs font-medium" style={{ background: (roleColors[selectedUser.role] || '#75756B') + '15', color: roleColors[selectedUser.role] || '#75756B' }}>
                        {selectedUser.role}
                      </span>
                      <StatusBadge status={selectedUser.status} />
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <button className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-[#2E7D32] text-white rounded-xl text-sm font-medium hover:bg-[#1B5E20] transition-colors">
                    {selectedUser.status === 'blocked' ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                    {selectedUser.status === 'blocked' ? 'Débloquer' : 'Bloquer'}
                  </button>
                  <Link to="/messages" className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-[#1565C0] text-white rounded-xl text-sm font-medium hover:bg-[#0D47A1] transition-colors">
                    <Send className="w-4 h-4" /> Message
                  </Link>
                </div>

                {/* Info Sections */}
                <div className="space-y-4">
                  <div>
                    <h5 className="text-sm font-semibold text-[#1A1A14] mb-2">Informations</h5>
                    <div className="bg-[#FAFAF5] rounded-xl p-4 space-y-2 text-sm">
                      <div className="flex justify-between"><span className="text-[#75756B]">Type</span><span className="text-[#1A1A14] font-medium">{selectedUser.role}</span></div>
                      <div className="flex justify-between"><span className="text-[#75756B]">Localisation</span><span className="text-[#1A1A14] font-medium">{selectedUser.location}</span></div>
                      <div className="flex justify-between"><span className="text-[#75756B]">Inscrit le</span><span className="text-[#1A1A14] font-medium">{selectedUser.registered}</span></div>
                      <div className="flex justify-between"><span className="text-[#75756B]">Dernière connexion</span><span className="text-[#1A1A14] font-medium">{selectedUser.lastLogin}</span></div>
                    </div>
                  </div>
                  <div>
                    <h5 className="text-sm font-semibold text-[#1A1A14] mb-2">Activité</h5>
                    <div className="bg-[#FAFAF5] rounded-xl p-4 space-y-2 text-sm">
                      <div className="flex justify-between"><span className="text-[#75756B]">Commandes</span><span className="text-[#1A1A14] font-medium">{selectedUser.orders}</span></div>
                      <div className="flex justify-between"><span className="text-[#75756B]">Messages</span><span className="text-[#1A1A14] font-medium">{Math.floor(Math.random() * 50) + 5}</span></div>
                      {selectedUser.role === 'Producteur' && <div className="flex justify-between"><span className="text-[#75756B]">Produits</span><span className="text-[#1A1A14] font-medium">{Math.floor(Math.random() * 10) + 2}</span></div>}
                    </div>
                  </div>
                  <div>
                    <h5 className="text-sm font-semibold text-[#1A1A14] mb-2">Notes admin</h5>
                    <textarea
                      placeholder="Ajouter des notes internes..."
                      className="w-full px-3 py-2.5 bg-[#FAFAF5] border border-[#EEEEEA] rounded-xl text-sm text-[#42423A] placeholder:text-[#BDBDB5] focus:outline-none focus:border-[#2E7D32] resize-none"
                      rows={3}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ──────────────────────── TAB 3: KYC VALIDATION ──────────────────────── */
function KycTab() {
  const [kycTab, setKycTab] = useState<'pending' | 'verified' | 'rejected'>('pending');
  const [modalAction, setModalAction] = useState<{ type: string; producer: (typeof kycQueue)[0] | null }>({ type: '', producer: null });

  const filtered = kycQueue.filter((k) => k.status === kycTab);

  return (
    <motion.div variants={staggerContainer} initial="initial" animate="animate" className="space-y-4">
      {/* Status Tabs */}
      <motion.div variants={staggerChild} className="flex gap-2">
        {[
          { key: 'pending', label: 'En attente', count: 12 },
          { key: 'verified', label: 'Validés', count: 1247 },
          { key: 'rejected', label: 'Rejetés', count: 26 },
        ].map((t) => (
          <button
            key={t.key}
            onClick={() => setKycTab(t.key as typeof kycTab)}
            className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${kycTab === t.key ? 'bg-[#2E7D32] text-white' : 'bg-white border border-[#EEEEEA] text-[#75756B] hover:bg-[#F5F5F0]'}`}
          >
            {t.label} ({t.count})
          </button>
        ))}
      </motion.div>

      {/* KYC Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filtered.map((producer) => (
          <motion.div
            key={producer.id}
            variants={staggerChild}
            className="bg-white border border-[#EEEEEA] rounded-2xl p-5"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-[#E8F5E9] flex items-center justify-center text-[#2E7D32] font-bold text-lg">
                  {producer.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#1A1A14]">{producer.name}</p>
                  <p className="text-xs text-[#75756B]">{producer.type} — {producer.location}</p>
                </div>
              </div>
              <span className="text-xs text-[#BDBDB5]">{producer.date}</span>
            </div>
            <div className="flex flex-wrap gap-2 mb-3">
              {producer.certifications.map((c) => (
                <span key={c} className="px-2 py-0.5 bg-[#E8F5E9] text-[#2E7D32] rounded-full text-xs font-medium">{c}</span>
              ))}
            </div>
            <p className="text-xs text-[#75756B] mb-3">{producer.documents} documents soumis</p>
            <div className="flex gap-2">
              <button onClick={() => setModalAction({ type: 'approve', producer })} className="flex-1 flex items-center justify-center gap-2 py-2 bg-[#E8F5E9] text-[#2E7D32] rounded-xl text-sm font-medium hover:bg-[#2E7D32] hover:text-white transition-colors">
                <CheckCircle className="w-4 h-4" /> Approuver
              </button>
              <button onClick={() => setModalAction({ type: 'reject', producer })} className="flex-1 flex items-center justify-center gap-2 py-2 bg-[#FFEBEE] text-[#D32F2F] rounded-xl text-sm font-medium hover:bg-[#D32F2F] hover:text-white transition-colors">
                <XCircle className="w-4 h-4" /> Rejeter
              </button>
              <button onClick={() => setModalAction({ type: 'info', producer })} className="flex-1 flex items-center justify-center gap-2 py-2 bg-[#FFF8E1] text-[#F9A825] rounded-xl text-sm font-medium hover:bg-[#F9A825] hover:text-white transition-colors">
                <HelpCircle className="w-4 h-4" /> Infos
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {modalAction.producer && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/50 z-[60]" onClick={() => setModalAction({ type: '', producer: null })} />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-white rounded-2xl p-6 z-[70]"
            >
              {modalAction.type === 'approve' && (
                <>
                  <h3 className="font-display font-semibold text-lg text-[#1A1A14] mb-2">Valider {modalAction.producer.name} ?</h3>
                  <p className="text-sm text-[#75756B] mb-4">Le producteur sera approuvé et pourra commencer à vendre sur la plateforme.</p>
                  <label className="flex items-center gap-2 mb-6">
                    <input type="checkbox" className="w-4 h-4 accent-[#2E7D32]" defaultChecked />
                    <span className="text-sm text-[#42423A]">Envoyer un email de confirmation</span>
                  </label>
                  <div className="flex gap-3">
                    <button onClick={() => setModalAction({ type: '', producer: null })} className="flex-1 py-2.5 bg-[#2E7D32] text-white rounded-xl text-sm font-medium hover:bg-[#1B5E20] transition-colors">Valider</button>
                    <button onClick={() => setModalAction({ type: '', producer: null })} className="flex-1 py-2.5 bg-white border border-[#EEEEEA] text-[#75756B] rounded-xl text-sm font-medium hover:bg-[#F5F5F0] transition-colors">Annuler</button>
                  </div>
                </>
              )}
              {modalAction.type === 'reject' && (
                <>
                  <h3 className="font-display font-semibold text-lg text-[#1A1A14] mb-2">Rejeter {modalAction.producer.name} ?</h3>
                  <select className="w-full px-3 py-2.5 bg-[#FAFAF5] border border-[#EEEEEA] rounded-xl text-sm text-[#42423A] focus:outline-none focus:border-[#2E7D32] mb-3">
                    <option>Documents incomplets</option>
                    <option>Informations incorrectes</option>
                    <option>Non conforme aux critères</option>
                    <option>Autre</option>
                  </select>
                  <textarea placeholder="Commentaire (optionnel)" className="w-full px-3 py-2.5 bg-[#FAFAF5] border border-[#EEEEEA] rounded-xl text-sm text-[#42423A] placeholder:text-[#BDBDB5] focus:outline-none focus:border-[#2E7D32] resize-none mb-4" rows={3} />
                  <div className="flex gap-3">
                    <button onClick={() => setModalAction({ type: '', producer: null })} className="flex-1 py-2.5 bg-[#D32F2F] text-white rounded-xl text-sm font-medium hover:bg-[#B71C1C] transition-colors">Rejeter et notifier</button>
                    <button onClick={() => setModalAction({ type: '', producer: null })} className="flex-1 py-2.5 bg-white border border-[#EEEEEA] text-[#75756B] rounded-xl text-sm font-medium hover:bg-[#F5F5F0] transition-colors">Annuler</button>
                  </div>
                </>
              )}
              {modalAction.type === 'info' && (
                <>
                  <h3 className="font-display font-semibold text-lg text-[#1A1A14] mb-2">Demander des informations</h3>
                  <textarea placeholder="Message au producteur..." className="w-full px-3 py-2.5 bg-[#FAFAF5] border border-[#EEEEEA] rounded-xl text-sm text-[#42423A] placeholder:text-[#BDBDB5] focus:outline-none focus:border-[#2E7D32] resize-none mb-4" rows={4} defaultValue={`Bonjour,\n\nPour compléter votre validation, pourriez-vous nous envoyer :\n\n- `} />
                  <div className="flex gap-3">
                    <button onClick={() => setModalAction({ type: '', producer: null })} className="flex-1 py-2.5 bg-[#F9A825] text-white rounded-xl text-sm font-medium hover:bg-[#E08E00] transition-colors">Envoyer la demande</button>
                    <button onClick={() => setModalAction({ type: '', producer: null })} className="flex-1 py-2.5 bg-white border border-[#EEEEEA] text-[#75756B] rounded-xl text-sm font-medium hover:bg-[#F5F5F0] transition-colors">Annuler</button>
                  </div>
                </>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ──────────────────────── TAB 4: MODERATION ──────────────────────── */
function ModerationTab() {
  const [modTab, setModTab] = useState<'products' | 'reviews' | 'messages' | 'disputes'>('products');
  const [selectedDispute, setSelectedDispute] = useState<(typeof disputes)[0] | null>(null);

  const tabs = [
    { key: 'products', label: 'Produits signalés', count: 7 },
    { key: 'reviews', label: 'Avis signalés', count: 4 },
    { key: 'messages', label: 'Messages signalés', count: 2 },
    { key: 'disputes', label: 'Litiges', count: 3 },
  ];

  return (
    <motion.div variants={staggerContainer} initial="initial" animate="animate" className="space-y-4">
      {/* Tabs */}
      <motion.div variants={staggerChild} className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setModTab(t.key as typeof modTab)}
            className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${modTab === t.key ? 'bg-[#2E7D32] text-white' : 'bg-white border border-[#EEEEEA] text-[#75756B] hover:bg-[#F5F5F0]'}`}
          >
            {t.label} ({t.count})
          </button>
        ))}
      </motion.div>

      {/* Products Table */}
      {modTab === 'products' && (
        <motion.div variants={staggerChild} className="bg-white border border-[#EEEEEA] rounded-2xl overflow-hidden overflow-x-auto">
          <table className="w-full min-w-[700px]">
            <thead>
              <tr className="bg-[#F5F5F0]">
                {['Produit', 'Producteur', 'Raison', 'Signalé par', 'Date', 'Sévérité', 'Actions'].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[#75756B]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {flaggedProducts.map((p) => (
                <tr key={p.id} className="border-t border-[#EEEEEA] hover:bg-[#E8F5E9]/30 transition-colors">
                  <td className="px-4 py-3 text-sm font-medium text-[#1A1A14]">{p.name}</td>
                  <td className="px-4 py-3 text-sm text-[#75756B]">{p.producer}</td>
                  <td className="px-4 py-3 text-sm text-[#42423A]">{p.reason}</td>
                  <td className="px-4 py-3 text-sm text-[#75756B]">{p.reportedBy}</td>
                  <td className="px-4 py-3 text-sm text-[#BDBDB5]">{p.date}</td>
                  <td className="px-4 py-3"><SeverityBadge severity={p.severity} /></td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      <button className="px-2 py-1 bg-[#FFEBEE] text-[#D32F2F] rounded-lg text-xs font-medium hover:bg-[#D32F2F] hover:text-white transition-colors">Retirer</button>
                      <button className="px-2 py-1 bg-[#E8F5E9] text-[#2E7D32] rounded-lg text-xs font-medium hover:bg-[#2E7D32] hover:text-white transition-colors">Conserver</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      )}

      {/* Disputes */}
      {modTab === 'disputes' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {disputes.map((d) => (
              <motion.div
                key={d.id}
                variants={staggerChild}
                className={`bg-white border rounded-2xl p-5 cursor-pointer transition-all ${selectedDispute?.id === d.id ? 'border-[#2E7D32] ring-2 ring-[#2E7D32]/10' : 'border-[#EEEEEA] hover:border-[#BDBDB5]'}`}
                onClick={() => setSelectedDispute(d)}
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="text-xs font-mono text-[#BDBDB5]">{d.id}</p>
                    <p className="text-sm font-semibold text-[#1A1A14] mt-1">{d.orderId}</p>
                  </div>
                  <SeverityBadge severity={d.severity} />
                </div>
                <p className="text-sm text-[#75756B] mb-2">{d.parties}</p>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm text-[#1A1A14]">{d.amount.toLocaleString()} FCFA</span>
                  <StatusBadge status={d.status} />
                </div>
                <p className="text-xs text-[#BDBDB5] mt-2">{d.reason} — {d.date}</p>
              </motion.div>
            ))}
          </div>

          {/* Mediation Panel */}
          {selectedDispute && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white border border-[#EEEEEA] rounded-2xl p-6">
              <h4 className="font-display font-semibold text-lg text-[#1A1A14] mb-4">Protocole de médiation — {selectedDispute.id}</h4>

              {/* 3-Step Protocol */}
              <div className="flex items-center gap-4 mb-6">
                {['Collecte des preuves', 'Analyse & décision', 'Résolution'].map((step, idx) => (
                  <div key={step} className="flex-1 flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm ${idx <= 1 ? 'bg-[#2E7D32]' : 'bg-[#EEEEEA] text-[#75756B]'}`}>
                      {idx <= 1 ? <CheckCircle className="w-4 h-4" /> : idx + 1}
                    </div>
                    <span className={`text-sm font-medium ${idx <= 1 ? 'text-[#1A1A14]' : 'text-[#75756B]'}`}>{step}</span>
                    {idx < 2 && <div className={`flex-1 h-0.5 ${idx < 1 ? 'bg-[#2E7D32]' : 'bg-[#EEEEEA]'}`} />}
                  </div>
                ))}
              </div>

              {/* Resolution Form */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-[#75756B] mb-1.5 block">Décision</label>
                  <select className="w-full px-3 py-2.5 bg-[#FAFAF5] border border-[#EEEEEA] rounded-xl text-sm text-[#42423A] focus:outline-none focus:border-[#2E7D32]">
                    <option>En faveur du producteur</option>
                    <option>En faveur du distributeur</option>
                    <option>Compromis</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#75756B] mb-1.5 block">Montant de résolution (FCFA)</label>
                  <input type="number" defaultValue={Math.floor(selectedDispute.amount / 2)} className="w-full px-3 py-2.5 bg-[#FAFAF5] border border-[#EEEEEA] rounded-xl text-sm text-[#42423A] focus:outline-none focus:border-[#2E7D32]" />
                </div>
              </div>
              <div className="mt-4">
                <label className="text-xs font-semibold text-[#75756B] mb-1.5 block">Notes</label>
                <textarea placeholder="Notes sur la résolution..." className="w-full px-3 py-2.5 bg-[#FAFAF5] border border-[#EEEEEA] rounded-xl text-sm text-[#42423A] placeholder:text-[#BDBDB5] focus:outline-none focus:border-[#2E7D32] resize-none" rows={3} />
              </div>
              <button className="mt-4 px-6 py-2.5 bg-[#2E7D32] text-white rounded-xl text-sm font-medium hover:bg-[#1B5E20] transition-colors">
                Résoudre le litige
              </button>
            </motion.div>
          )}
        </div>
      )}

      {/* Placeholder for Reviews and Messages tabs */}
      {modTab === 'reviews' && (
        <motion.div variants={staggerChild} className="bg-white border border-[#EEEEEA] rounded-2xl p-8 text-center">
          <Star className="w-12 h-12 text-[#F9A825] mx-auto mb-3" />
          <p className="text-[#75756B]">4 avis signalés en attente de modération</p>
        </motion.div>
      )}
      {modTab === 'messages' && (
        <motion.div variants={staggerChild} className="bg-white border border-[#EEEEEA] rounded-2xl p-8 text-center">
          <MessageSquare className="w-12 h-12 text-[#1565C0] mx-auto mb-3" />
          <p className="text-[#75756B]">2 messages signalés en attente de modération</p>
        </motion.div>
      )}
    </motion.div>
  );
}

/* ──────────────────────── TAB 5: ANALYTICS ──────────────────────── */
function AnalyticsTab() {
  return (
    <motion.div variants={staggerContainer} initial="initial" animate="animate" className="space-y-6">
      {/* Cameroon Heat Map */}
      <motion.div variants={staggerChild} className="bg-white border border-[#EEEEEA] rounded-2xl p-6">
        <h3 className="font-display font-semibold text-lg text-[#1A1A14] mb-4">Répartition géographique des producteurs</h3>
        <div className="rounded-xl overflow-hidden" style={{ height: 400 }}>
          <MapContainer center={[6.0, 12.0]} zoom={5.5} style={{ width: '100%', height: '100%' }}>
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {cameroonRegions.map((region) => (
              <CircleMarker
                key={region.name}
                center={[region.lat, region.lng]}
                radius={Math.sqrt(region.producers) / 1.5}
                fillColor={`rgba(46, 125, 50, ${region.activity / 100})`}
                color="#2E7D32"
                weight={1}
                fillOpacity={0.6}
              >
                <LeafletTooltip>
                  <div className="text-xs">
                    <strong>{region.name}</strong><br />
                    {region.producers} producteurs<br />
                    Activité: {region.activity}%
                  </div>
                </LeafletTooltip>
              </CircleMarker>
            ))}
          </MapContainer>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Transaction Trends */}
        <motion.div variants={staggerChild} className="bg-white border border-[#EEEEEA] rounded-2xl p-6">
          <h3 className="font-display font-semibold text-lg text-[#1A1A14] mb-4">Volume et nombre de transactions</h3>
          <ResponsiveContainer width="100%" height={280}>
            <ComposedChart data={transactionVolumeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#EEEEEA" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#75756B' }} axisLine={{ stroke: '#EEEEEA' }} />
              <YAxis yAxisId="left" tick={{ fontSize: 12, fill: '#75756B' }} axisLine={{ stroke: '#EEEEEA' }} />
              <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 12, fill: '#75756B' }} axisLine={{ stroke: '#EEEEEA' }} tickFormatter={(v) => `${v}M`} />
              <Tooltip contentStyle={{ background: '#fff', border: '1px solid #EEEEEA', borderRadius: '10px', fontSize: '13px' }} />
              <Legend />
              <Bar yAxisId="left" dataKey="count" name="Transactions" fill="#2E7D32" radius={[4, 4, 0, 0]} />
              <Line yAxisId="right" type="monotone" dataKey="volume" name="Volume (M FCFA)" stroke="#1565C0" strokeWidth={2} dot={{ fill: '#1565C0', r: 4, strokeWidth: 2, stroke: '#fff' }} />
            </ComposedChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Category Breakdown */}
        <motion.div variants={staggerChild} className="bg-white border border-[#EEEEEA] rounded-2xl p-6">
          <h3 className="font-display font-semibold text-lg text-[#1A1A14] mb-4">Répartition par catégorie</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={categoryBreakdown} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#EEEEEA" />
              <XAxis type="number" tick={{ fontSize: 12, fill: '#75756B' }} tickFormatter={(v) => `${v}%`} />
              <YAxis dataKey="name" type="category" tick={{ fontSize: 11, fill: '#75756B' }} width={100} />
              <Tooltip formatter={(value: number) => `${value}%`} />
              <Bar dataKey="value" fill="#2E7D32" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* User Growth */}
      <motion.div variants={staggerChild} className="bg-white border border-[#EEEEEA] rounded-2xl p-6">
        <h3 className="font-display font-semibold text-lg text-[#1A1A14] mb-4">Croissance des utilisateurs</h3>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={userGrowthData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#EEEEEA" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#75756B' }} axisLine={{ stroke: '#EEEEEA' }} />
            <YAxis tick={{ fontSize: 12, fill: '#75756B' }} axisLine={{ stroke: '#EEEEEA' }} />
            <Tooltip contentStyle={{ background: '#fff', border: '1px solid #EEEEEA', borderRadius: '10px', fontSize: '13px' }} />
            <Legend />
            <Line type="monotone" dataKey="producers" name="Producteurs" stroke="#2E7D32" strokeWidth={2} dot={{ fill: '#2E7D32', r: 4, strokeWidth: 2, stroke: '#fff' }} />
            <Line type="monotone" dataKey="distributors" name="Distributeurs" stroke="#1565C0" strokeWidth={2} dot={{ fill: '#1565C0', r: 4, strokeWidth: 2, stroke: '#fff' }} />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Top Producers Table */}
      <motion.div variants={staggerChild} className="bg-white border border-[#EEEEEA] rounded-2xl overflow-hidden overflow-x-auto">
        <h3 className="font-display font-semibold text-lg text-[#1A1A14] p-6 pb-4">Top producteurs (par CA)</h3>
        <table className="w-full min-w-[600px]">
          <thead>
            <tr className="bg-[#F5F5F0]">
              {['Rang', 'Producteur', 'CA mensuel', 'Commandes', 'Commission'].map((h) => (
                <th key={h} className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[#75756B]">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {topProducersRevenue.map((p) => (
              <tr key={p.rank} className="border-t border-[#EEEEEA] hover:bg-[#E8F5E9]/30 transition-colors">
                <td className="px-6 py-4">
                  <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${p.rank <= 3 ? 'bg-[#E8F5E9] text-[#2E7D32]' : 'bg-[#F5F5F0] text-[#75756B]'}`}>
                    {p.rank}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <p className="text-sm font-medium text-[#1A1A14]">{p.fullName}</p>
                  <p className="text-xs text-[#BDBDB5]">{p.name}</p>
                </td>
                <td className="px-6 py-4 font-mono text-sm text-[#1A1A14]">{p.revenue.toLocaleString()} FCFA</td>
                <td className="px-6 py-4 text-sm text-[#75756B]">{p.orders}</td>
                <td className="px-6 py-4 font-mono text-sm text-[#75756B]">{p.commission.toLocaleString()} FCFA</td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>

      {/* Export */}
      <motion.div variants={staggerChild} className="flex flex-wrap gap-3">
        <button className="flex items-center gap-2 px-5 py-2.5 bg-[#2E7D32] text-white rounded-xl text-sm font-medium hover:bg-[#1B5E20] transition-colors">
          <Download className="w-4 h-4" /> Exporter CSV
        </button>
        <button className="flex items-center gap-2 px-5 py-2.5 bg-white border border-[#EEEEEA] text-[#42423A] rounded-xl text-sm font-medium hover:bg-[#F5F5F0] transition-colors">
          <Download className="w-4 h-4" /> Exporter Excel
        </button>
      </motion.div>
    </motion.div>
  );
}

/* ──────────────────────── TAB 6: FINANCES ──────────────────────── */
function FinancesTab() {
  const [commissionRate, setCommissionRate] = useState(3.5);

  const totalCommission = revenueData.reduce((a, c) => a + c.commission, 0);
  const pendingPayout = payoutData.filter((p) => p.status === 'pending').reduce((a, c) => a + c.amount, 0);

  return (
    <motion.div variants={staggerContainer} initial="initial" animate="animate" className="space-y-6">
      {/* Commission Overview */}
      <motion.div variants={staggerChild} className="bg-white border border-[#EEEEEA] rounded-2xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <p className="text-sm text-[#75756B]">Commission totale générée</p>
            <p className="font-display font-bold text-3xl text-[#1A1A14]">{(totalCommission / 1000000).toFixed(1)}M FCFA</p>
          </div>
          <div className="flex items-center gap-4 bg-[#FAFAF5] rounded-xl px-4 py-3">
            <Percent className="w-5 h-5 text-[#2E7D32]" />
            <div>
              <label className="text-xs text-[#75756B]">Taux de commission</label>
              <div className="flex items-center gap-3">
                <input
                  type="range"
                  min={1}
                  max={10}
                  step={0.5}
                  value={commissionRate}
                  onChange={(e) => setCommissionRate(Number(e.target.value))}
                  className="w-32 accent-[#2E7D32]"
                />
                <input
                  type="number"
                  value={commissionRate}
                  onChange={(e) => setCommissionRate(Number(e.target.value))}
                  className="w-16 px-2 py-1 bg-white border border-[#EEEEEA] rounded-lg text-sm text-center font-mono"
                />
                <span className="text-sm text-[#75756B]">%</span>
              </div>
            </div>
            <button className="px-4 py-2 bg-[#2E7D32] text-white rounded-xl text-sm font-medium hover:bg-[#1B5E20] transition-colors">
              Appliquer
            </button>
          </div>
        </div>
      </motion.div>

      {/* Financial Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <motion.div variants={staggerChild} className="bg-white border border-[#EEEEEA] rounded-2xl p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#75756B]">Revenus totaux</p>
          <p className="mt-2 font-mono text-2xl font-medium text-[#2E7D32]">{revenueData.reduce((a, c) => a + c.revenue, 0).toLocaleString()} FCFA</p>
        </motion.div>
        <motion.div variants={staggerChild} className="bg-white border border-[#EEEEEA] rounded-2xl p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#75756B]">Paiements en attente</p>
          <p className="mt-2 font-mono text-2xl font-medium text-[#EF6C00]">{pendingPayout.toLocaleString()} FCFA</p>
        </motion.div>
        <motion.div variants={staggerChild} className="bg-white border border-[#EEEEEA] rounded-2xl p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#75756B]">Taux moyen</p>
          <p className="mt-2 font-mono text-2xl font-medium text-[#1565C0]">{commissionRate}%</p>
        </motion.div>
      </div>

      {/* Revenue by Source */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div variants={staggerChild} className="bg-white border border-[#EEEEEA] rounded-2xl p-6">
          <h3 className="font-display font-semibold text-lg text-[#1A1A14] mb-4">Répartition des revenus</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={revenueBySource} cx="50%" cy="50%" outerRadius={90} paddingAngle={4} dataKey="value">
                {revenueBySource.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => `${value}%`} />
              <Legend formatter={(value) => <span className="text-xs text-[#75756B]">{value}</span>} />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Payout Table */}
        <motion.div variants={staggerChild} className="bg-white border border-[#EEEEEA] rounded-2xl p-6">
          <h3 className="font-display font-semibold text-lg text-[#1A1A14] mb-4">Paiements récents</h3>
          <div className="space-y-3">
            {payoutData.map((p) => (
              <div key={p.id} className="flex items-center justify-between p-3 bg-[#FAFAF5] rounded-xl">
                <div>
                  <p className="text-sm font-medium text-[#1A1A14]">{p.producer}</p>
                  <p className="text-xs text-[#BDBDB5]">{p.date}</p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-sm font-medium text-[#1A1A14]">{p.amount.toLocaleString()} FCFA</p>
                  <StatusBadge status={p.status} />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

/* ──────────────────────── TAB 7: CONFIGURATION ──────────────────────── */
function ConfigTab() {
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [expandedCategory, setExpandedCategory] = useState<number | null>(null);
  const [expandedZone, setExpandedZone] = useState<number | null>(null);

  return (
    <motion.div variants={staggerContainer} initial="initial" animate="animate" className="space-y-6">
      {/* Product Categories */}
      <motion.div variants={staggerChild} className="bg-white border border-[#EEEEEA] rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display font-semibold text-lg text-[#1A1A14]">Catégories de produits</h3>
          <button className="flex items-center gap-2 px-4 py-2 bg-[#2E7D32] text-white rounded-xl text-sm font-medium hover:bg-[#1B5E20] transition-colors">
            <Plus className="w-4 h-4" /> Ajouter
          </button>
        </div>
        <div className="space-y-2">
          {filiereCategories.map((cat) => (
            <div key={cat.id} className="border border-[#EEEEEA] rounded-xl overflow-hidden">
              <button
                onClick={() => setExpandedCategory(expandedCategory === cat.id ? null : cat.id)}
                className="w-full flex items-center justify-between px-4 py-3 hover:bg-[#FAFAF5] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-[#1A1A14]">{cat.name}</span>
                  <span className="px-2 py-0.5 bg-[#F5F5F0] text-[#75756B] rounded-full text-xs">{cat.count} produits</span>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-1.5 text-[#75756B] hover:text-[#1565C0] hover:bg-[#E3F2FD] rounded-lg transition-colors">
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button className="p-1.5 text-[#75756B] hover:text-[#D32F2F] hover:bg-[#FFEBEE] rounded-lg transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <ChevronDown className={`w-4 h-4 text-[#BDBDB5] transition-transform ${expandedCategory === cat.id ? 'rotate-180' : ''}`} />
                </div>
              </button>
              {expandedCategory === cat.id && (
                <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} className="px-4 pb-3">
                  <div className="flex flex-wrap gap-2 pt-2 border-t border-[#EEEEEA]">
                    {cat.subcategories.map((sub) => (
                      <span key={sub} className="px-3 py-1 bg-[#E8F5E9] text-[#2E7D32] rounded-full text-xs font-medium">{sub}</span>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>
          ))}
        </div>
      </motion.div>

      {/* Geographic Zones */}
      <motion.div variants={staggerChild} className="bg-white border border-[#EEEEEA] rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display font-semibold text-lg text-[#1A1A14]">Zones géographiques</h3>
          <button className="flex items-center gap-2 px-4 py-2 bg-[#2E7D32] text-white rounded-xl text-sm font-medium hover:bg-[#1B5E20] transition-colors">
            <Plus className="w-4 h-4" /> Ajouter
          </button>
        </div>
        <div className="space-y-2">
          {geographicZones.map((zone, idx) => (
            <div key={zone.region} className="border border-[#EEEEEA] rounded-xl overflow-hidden">
              <button
                onClick={() => setExpandedZone(expandedZone === idx ? null : idx)}
                className="w-full flex items-center justify-between px-4 py-3 hover:bg-[#FAFAF5] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Globe className="w-4 h-4 text-[#2E7D32]" />
                  <span className="text-sm font-medium text-[#1A1A14]">{zone.region}</span>
                  <span className="px-2 py-0.5 bg-[#F5F5F0] text-[#75756B] rounded-full text-xs">{zone.producers} producteurs</span>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-1.5 text-[#75756B] hover:text-[#1565C0] hover:bg-[#E3F2FD] rounded-lg transition-colors">
                    <Pencil className="w-4 h-4" />
                  </button>
                  <ChevronDown className={`w-4 h-4 text-[#BDBDB5] transition-transform ${expandedZone === idx ? 'rotate-180' : ''}`} />
                </div>
              </button>
              {expandedZone === idx && (
                <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} className="px-4 pb-3">
                  <div className="flex flex-wrap gap-2 pt-2 border-t border-[#EEEEEA]">
                    {zone.cities.map((city) => (
                      <span key={city} className="px-3 py-1 bg-[#E3F2FD] text-[#1565C0] rounded-full text-xs font-medium">{city}</span>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>
          ))}
        </div>
      </motion.div>

      {/* Platform Settings */}
      <motion.div variants={staggerChild} className="bg-white border border-[#EEEEEA] rounded-2xl p-6">
        <h3 className="font-display font-semibold text-lg text-[#1A1A14] mb-4">Paramètres de la plateforme</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="text-xs font-semibold text-[#75756B] mb-1.5 block">Commission par défaut (%)</label>
            <input type="number" defaultValue={3.5} className="w-full px-3 py-2.5 bg-[#FAFAF5] border border-[#EEEEEA] rounded-xl text-sm text-[#42423A] focus:outline-none focus:border-[#2E7D32]" />
          </div>
          <div>
            <label className="text-xs font-semibold text-[#75756B] mb-1.5 block">Commande minimale (FCFA)</label>
            <input type="number" defaultValue={50000} className="w-full px-3 py-2.5 bg-[#FAFAF5] border border-[#EEEEEA] rounded-xl text-sm text-[#42423A] focus:outline-none focus:border-[#2E7D32]" />
          </div>
          <div>
            <label className="text-xs font-semibold text-[#75756B] mb-1.5 block">Devise</label>
            <select className="w-full px-3 py-2.5 bg-[#FAFAF5] border border-[#EEEEEA] rounded-xl text-sm text-[#42423A] focus:outline-none focus:border-[#2E7D32]">
              <option>FCA (Franc CFA)</option>
              <option>EUR (Euro)</option>
              <option>USD (Dollar)</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold text-[#75756B] mb-1.5 block">Langue par défaut</label>
            <select className="w-full px-3 py-2.5 bg-[#FAFAF5] border border-[#EEEEEA] rounded-xl text-sm text-[#42423A] focus:outline-none focus:border-[#2E7D32]">
              <option>Français</option>
              <option>English</option>
            </select>
          </div>
        </div>
        <div className="mt-6 flex items-center justify-between p-4 bg-[#FAFAF5] rounded-xl">
          <div className="flex items-center gap-3">
            <Sliders className="w-5 h-5 text-[#75756B]" />
            <div>
              <p className="text-sm font-medium text-[#1A1A14]">Mode maintenance</p>
              <p className="text-xs text-[#75756B]">Rendre la plateforme inaccessible aux utilisateurs</p>
            </div>
          </div>
          <button
            onClick={() => setMaintenanceMode(!maintenanceMode)}
            className="relative w-12 h-7 rounded-full transition-colors"
            style={{ background: maintenanceMode ? '#2E7D32' : '#BDBDB5' }}
          >
            <div
              className="absolute top-0.5 w-6 h-6 bg-white rounded-full shadow transition-transform"
              style={{ transform: maintenanceMode ? 'translateX(22px)' : 'translateX(2px)' }}
            />
          </button>
        </div>
      </motion.div>

      {/* Pricing Plans */}
      <motion.div variants={staggerChild} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { name: 'Gratuit', price: '0 FCFA/mois', features: ['Accès marketplace', 'Profil basique', '5 messages/jour'], color: '#75756B' },
          { name: 'Pro', price: '25 000 FCFA/mois', features: ['Tout du plan Gratuit', 'Profil vérifié', 'Messages illimités', 'Analytics basiques', 'Support prioritaire'], color: '#2E7D32', popular: true },
          { name: 'Enterprise', price: '100 000 FCFA/mois', features: ['Tout du plan Pro', 'API access', 'Account manager', 'Analytics avancés', 'Intégration logistique'], color: '#6A1B9A' },
        ].map((plan) => (
          <div key={plan.name} className={`bg-white border rounded-2xl p-6 ${plan.popular ? 'border-[#2E7D32] ring-2 ring-[#2E7D32]/10' : 'border-[#EEEEEA]'}`}>
            {plan.popular && <span className="px-3 py-1 bg-[#E8F5E9] text-[#2E7D32] rounded-full text-xs font-semibold">Populaire</span>}
            <h4 className="font-display font-semibold text-lg mt-3" style={{ color: plan.color }}>{plan.name}</h4>
            <p className="font-mono text-xl font-medium text-[#1A1A14] mt-1">{plan.price}</p>
            <ul className="mt-4 space-y-2">
              {plan.features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-[#42423A]">
                  <CheckCircle className="w-4 h-4 text-[#388E3C] shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </motion.div>
    </motion.div>
  );
}

/* ──────────────────────── MAIN COMPONENT ──────────────────────── */
const tabs = [
  { id: 'overview', label: 'Vue d\'ensemble', icon: LayoutDashboard },
  { id: 'users', label: 'Utilisateurs', icon: Users },
  { id: 'validation', label: 'Validation KYC', icon: ClipboardCheck },
  { id: 'moderation', label: 'Modération', icon: Flag },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'finances', label: 'Commissions', icon: CreditCard },
  { id: 'config', label: 'Configuration', icon: Settings },
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  const tabContent = useCallback(() => {
    switch (activeTab) {
      case 'overview': return <AdminOverviewTab />;
      case 'users': return <UsersTab />;
      case 'validation': return <KycTab />;
      case 'moderation': return <ModerationTab />;
      case 'analytics': return <AnalyticsTab />;
      case 'finances': return <FinancesTab />;
      case 'config': return <ConfigTab />;
      default: return <AdminOverviewTab />;
    }
  }, [activeTab]);

  return (
    <DashboardShell
      role="admin"
      activeTab={activeTab}
      onTabChange={setActiveTab}
      tabs={tabs}
      pageTitle="Administration"
    >
      {tabContent()}
    </DashboardShell>
  );
}
