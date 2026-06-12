import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, FileText, MessageCircle, Clock, CheckCircle, Package,
  Truck, CheckCircle2, XCircle, AlertTriangle,
  ChevronLeft, Star, MapPin, Phone, Download, Printer,
  X, Check
} from 'lucide-react';
import { orders, statusFilters, statusColors, statusBgColors } from '@/data/ordersData';
import type { Order, OrderStatus } from '@/data/ordersData';
import { MapContainer, TileLayer, Marker, Polyline } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

/* \u2500\u2500\u2500 Leaflet icon fix \u2500\u2500\u2500 */
const defaultIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = defaultIcon;

/* \u2500\u2500\u2500 Status Config \u2500\u2500\u2500 */
const statusConfig: Record<OrderStatus, { icon: typeof FileText; label: string }> = {
  'Devis': { icon: FileText, label: 'Devis' },
  'N\u00e9gociation': { icon: MessageCircle, label: 'N\u00e9gociation' },
  'En attente': { icon: Clock, label: 'En attente' },
  'Confirm\u00e9e': { icon: CheckCircle, label: 'Confirm\u00e9e' },
  'En pr\u00e9paration': { icon: Package, label: 'En pr\u00e9paration' },
  'Exp\u00e9di\u00e9e': { icon: Truck, label: 'Exp\u00e9di\u00e9e' },
  'Livr\u00e9e': { icon: CheckCircle2, label: 'Livr\u00e9e' },
  'Annul\u00e9e': { icon: XCircle, label: 'Annul\u00e9e' },
  'Litige': { icon: AlertTriangle, label: 'Litige' },
};

const timelineSteps: OrderStatus[] = ['Devis', 'N\u00e9gociation', 'Confirm\u00e9e', 'En pr\u00e9paration', 'Exp\u00e9di\u00e9e', 'Livr\u00e9e'];

/* \u2500\u2500\u2500 Rating Modal \u2500\u2500\u2500 */
function RatingModal({ order, onClose }: { order: Order; onClose: () => void }) {
  const [overallRating, setOverallRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [criteria, setCriteria] = useState({ quality: 0, delivery: 0, communication: 0, packaging: 0, conformity: 0 });
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const criteriaLabels = [
    { key: 'quality' as const, label: 'Qualit\u00e9 du produit' },
    { key: 'delivery' as const, label: 'Respect des d\u00e9lais' },
    { key: 'communication' as const, label: 'Communication' },
    { key: 'packaging' as const, label: 'Conditionnement' },
    { key: 'conformity' as const, label: 'Conformit\u00e9' },
  ];

  if (submitted) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4" onClick={onClose}>
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
          className="bg-white rounded-[24px] p-8 max-w-sm w-full text-center" onClick={e => e.stopPropagation()}>
          <div className="w-16 h-16 bg-[#E8F5E9] rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-[#388E3C]" />
          </div>
          <h3 className="font-display font-bold text-[20px] text-[#1A1A14] mb-2">\u00c9valuation envoy\u00e9e !</h3>
          <p className="text-[14px] text-[#75756B] mb-6">Merci pour votre retour.</p>
          <button onClick={onClose} className="w-full py-3 bg-[#2E7D32] text-white font-semibold rounded-[10px] hover:bg-[#1B5E20] transition-colors">Fermer</button>
        </motion.div>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4" onClick={onClose}>
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-[24px] max-w-[440px] w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        <div className="p-6 border-b border-[#EEEEEA] flex items-center justify-between">
          <h3 className="font-display font-bold text-[24px] text-[#1A1A14]">\u00c9valuer {order.producer.name}</h3>
          <button onClick={onClose} className="p-1 text-[#75756B] hover:text-[#1A1A14]"><X className="w-5 h-5" /></button>
        </div>
        <div className="p-6 space-y-5">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              {[1, 2, 3, 4, 5].map(star => (
                <button key={star} onMouseEnter={() => setHoverRating(star)} onMouseLeave={() => setHoverRating(0)} onClick={() => setOverallRating(star)} className="transition-transform hover:scale-110">
                  <Star className={`w-8 h-8 transition-colors ${star <= (hoverRating || overallRating) ? 'text-[#F9A825] fill-[#F9A825]' : 'text-[#EEEEEA]'}`} />
                </button>
              ))}
            </div>
            <p className="text-[13px] text-[#75756B]">
              {overallRating === 1 ? 'Insatisfaisant' : overallRating === 2 ? 'Peut mieux faire' : overallRating === 3 ? 'Satisfaisant' : overallRating === 4 ? 'Bien' : overallRating === 5 ? 'Excellent' : 'Cliquez pour noter'}
            </p>
          </div>
          <div className="space-y-3">
            {criteriaLabels.map(c => (
              <div key={c.key} className="flex items-center justify-between">
                <span className="text-[14px] text-[#42423A]">{c.label}</span>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map(star => (
                    <button key={star} onClick={() => setCriteria(prev => ({ ...prev, [c.key]: star }))} className="transition-transform hover:scale-110">
                      <Star className={`w-4 h-4 ${star <= criteria[c.key] ? 'text-[#F9A825] fill-[#F9A825]' : 'text-[#EEEEEA]'}`} />
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <textarea value={comment} onChange={e => setComment(e.target.value)} placeholder="Votre avis (optionnel)..." rows={3}
            className="w-full px-4 py-3 bg-[#FAFAF5] border border-[#EEEEEA] rounded-[10px] text-[14px] resize-none focus:outline-none focus:border-[#2E7D32]" />
          <button onClick={() => setSubmitted(true)} className="w-full py-3 bg-[#2E7D32] text-white font-semibold rounded-[10px] hover:bg-[#1B5E20] transition-colors">
            Soumettre l'\u00e9valuation
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* \u2500\u2500\u2500 Invoice Modal \u2500\u2500\u2500 */
function InvoiceModal({ order, type, onClose }: { order: Order; type: 'proforma' | 'final'; onClose: () => void }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4" onClick={onClose}>
      <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
        className="bg-white rounded-[24px] max-w-[600px] w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        <div className="p-6 border-b border-[#EEEEEA] flex items-center justify-between">
          <h3 className="font-display font-bold text-[24px] text-[#1A1A14]">{type === 'proforma' ? 'Facture Proforma' : 'Facture'}</h3>
          <div className="flex items-center gap-2">
            <button onClick={() => window.print()} className="p-2 text-[#75756B] hover:text-[#2E7D32] hover:bg-[#E8F5E9] rounded-[10px] transition-colors">
              <Printer className="w-5 h-5" />
            </button>
            <button onClick={onClose} className="p-2 text-[#75756B] hover:text-[#D32F2F] hover:bg-[#FFEBEE] rounded-[10px] transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
        <div className="p-8">
          <div className="text-center mb-8">
            <h2 className="font-display font-bold text-[28px] text-[#1B5E20] mb-1">AgriLink Pro</h2>
            <p className="text-[14px] text-[#75756B]">Plateforme B2B Agricole du Cameroun</p>
            <div className="mt-4 inline-block px-6 py-2 border-2 border-[#1B5E20] rounded-[10px]">
              <span className="font-display font-bold text-[20px] text-[#1B5E20]">{type === 'proforma' ? 'FACTURE PROFORMA' : 'FACTURE'}</span>
            </div>
          </div>
          <div className="flex justify-between mb-6 text-[13px]">
            <div>
              <p className="text-[#75756B]">Commande : <span className="font-mono font-semibold text-[#42423A]">{order.id}</span></p>
              <p className="text-[#75756B]">Date : {type === 'proforma' ? order.createdAt : order.updatedAt}</p>
            </div>
            {type === 'proforma' && <p className="text-right text-[#75756B]">Valable 30 jours</p>}
          </div>
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-[#F5F5F0] p-4 rounded-[10px]">
              <p className="text-[11px] font-semibold text-[#75756B] uppercase tracking-wider mb-1">Vendeur</p>
              <p className="text-[14px] font-semibold text-[#1A1A14]">{order.producer.name}</p>
              <p className="text-[12px] text-[#75756B]">{order.producer.location}</p>
            </div>
            <div className="bg-[#F5F5F0] p-4 rounded-[10px]">
              <p className="text-[11px] font-semibold text-[#75756B] uppercase tracking-wider mb-1">Acheteur</p>
              <p className="text-[14px] font-semibold text-[#1A1A14]">{order.distributor.name}</p>
              <p className="text-[12px] text-[#75756B]">{order.distributor.location}</p>
            </div>
          </div>
          <table className="w-full mb-6">
            <thead>
              <tr className="bg-[#F5F5F0]">
                <th className="text-left text-[11px] font-semibold text-[#75756B] uppercase tracking-wider px-3 py-2 rounded-tl-[6px]">Produit</th>
                <th className="text-right text-[11px] font-semibold text-[#75756B] uppercase tracking-wider px-3 py-2">Qt\u00e9</th>
                <th className="text-right text-[11px] font-semibold text-[#75756B] uppercase tracking-wider px-3 py-2">Prix unit.</th>
                <th className="text-right text-[11px] font-semibold text-[#75756B] uppercase tracking-wider px-3 py-2 rounded-tr-[6px]">Total</th>
              </tr>
            </thead>
            <tbody>
              {order.products.map((p, i) => (
                <tr key={i} className="border-b border-[#EEEEEA]">
                  <td className="px-3 py-3 text-[13px] text-[#42423A]">{p.name}</td>
                  <td className="px-3 py-3 text-[13px] text-[#42423A] text-right font-mono">{p.quantity.toLocaleString()} {p.unit}</td>
                  <td className="px-3 py-3 text-[13px] text-[#42423A] text-right font-mono">{p.unitPrice.toLocaleString()} FCFA</td>
                  <td className="px-3 py-3 text-[13px] text-[#1A1A14] text-right font-mono font-semibold">{p.total.toLocaleString()} FCFA</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="space-y-2 mb-6 ml-auto max-w-[280px]">
            <div className="flex justify-between text-[13px]">
              <span className="text-[#75756B]">Sous-total</span><span className="font-mono">{order.totalAmount.toLocaleString()} FCFA</span>
            </div>
            <div className="flex justify-between text-[13px]">
              <span className="text-[#75756B]">Commission ({order.commissionRate}%)</span><span className="font-mono text-[#D32F2F]">{order.commission.toLocaleString()} FCFA</span>
            </div>
            <div className="flex justify-between text-[13px]">
              <span className="text-[#75756B]">Transport</span><span className="font-mono">{order.transport.toLocaleString()} FCFA</span>
            </div>
            <div className="flex justify-between text-[16px] font-semibold border-t border-[#EEEEEA] pt-2">
              <span className="text-[#1A1A14]">Total TTC</span><span className="font-mono text-[#2E7D32]">{order.grandTotal.toLocaleString()} FCFA</span>
            </div>
          </div>
          {type === 'final' && (
            <div className="border-t border-[#EEEEEA] pt-4">
              <p className="text-[13px] text-[#75756B] mb-2">Livraison confirm\u00e9e le {order.updatedAt}</p>
              <p className="text-[13px] text-[#75756B]">N\u00b0 tracking : <span className="font-mono">{order.trackingNumber}</span></p>
            </div>
          )}
        </div>
        <div className="p-6 border-t border-[#EEEEEA] flex gap-3">
          <button onClick={() => window.print()} className="flex-1 py-3 bg-[#2E7D32] text-white font-semibold rounded-[10px] hover:bg-[#1B5E20] transition-colors flex items-center justify-center gap-2">
            <Printer className="w-4 h-4" /> Imprimer
          </button>
          <button onClick={onClose} className="flex-1 py-3 border border-[#EEEEEA] text-[#42423A] font-semibold rounded-[10px] hover:bg-[#F5F5F0] transition-colors">Fermer</button>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* \u2500\u2500\u2500 Main Orders Component \u2500\u2500\u2500 */
export default function Orders() {
  const [activeFilter, setActiveFilter] = useState('Toutes');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrderId, setSelectedOrderId] = useState<string>(orders[0].id);
  const [showRating, setShowRating] = useState(false);
  const [showInvoice, setShowInvoice] = useState<'proforma' | 'final' | null>(null);
  const [mobileDetail, setMobileDetail] = useState(false);

  const selectedOrder = orders.find(o => o.id === selectedOrderId) || orders[0];

  const filteredOrders = useMemo(() => {
    let result = orders;
    if (activeFilter === 'En n\u00e9gociation') result = result.filter(o => o.status === 'N\u00e9gociation');
    else if (activeFilter === 'En attente') result = result.filter(o => o.status === 'En attente');
    else if (activeFilter === 'Confirm\u00e9es') result = result.filter(o => o.status === 'Confirm\u00e9e');
    else if (activeFilter === 'En pr\u00e9paration') result = result.filter(o => o.status === 'En pr\u00e9paration');
    else if (activeFilter === 'Exp\u00e9di\u00e9es') result = result.filter(o => o.status === 'Exp\u00e9di\u00e9e');
    else if (activeFilter === 'Livr\u00e9es') result = result.filter(o => o.status === 'Livr\u00e9e');
    else if (activeFilter === 'Litiges') result = result.filter(o => o.status === 'Litige');
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(o => o.id.toLowerCase().includes(q) || o.products.some(p => p.name.toLowerCase().includes(q)) || o.producer.name.toLowerCase().includes(q));
    }
    return result;
  }, [activeFilter, searchQuery]);

  const handleSelectOrder = (id: string) => { setSelectedOrderId(id); setMobileDetail(true); };
  const completedSteps = selectedOrder.timeline.filter(t => t.completed).length;
  const progressPercent = (completedSteps / timelineSteps.length) * 100;

  return (
    <div className="min-h-[100dvh] pt-[72px] bg-[#FAFAF5]">
      <div className="bg-white border-b border-[#EEEEEA] px-4 sm:px-6 lg:px-8 py-4">
        <div className="max-w-[1400px] mx-auto">
          <h1 className="font-display font-bold text-[32px] text-[#1A1A14]">Mes commandes</h1>
          <p className="text-[14px] text-[#75756B] mt-1">Commandes re\u00e7ues et pass\u00e9es</p>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-4">
          {statusFilters.map(filter => (
            <button key={filter} onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-full text-[13px] font-semibold whitespace-nowrap transition-all duration-200 ${activeFilter === filter ? 'bg-[#2E7D32] text-white' : 'bg-white text-[#75756B] border border-[#EEEEEA] hover:bg-[#E8F5E9] hover:text-[#2E7D32]'}`}>
              {filter}
            </button>
          ))}
        </div>

        <div className="relative mb-6 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#BDBDB5]" />
          <input type="text" placeholder="Rechercher (ID, produit, producteur...)" value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-white border border-[#EEEEEA] rounded-[10px] text-[14px] focus:outline-none focus:border-[#2E7D32]" />
        </div>

        <div className="flex gap-6">
          {/* Order List */}
          <div className={`${mobileDetail ? 'hidden lg:block' : 'block'} w-full lg:w-[420px] space-y-3`}>
            <AnimatePresence>
              {filteredOrders.map((order, idx) => (
                <motion.div key={order.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
                  onClick={() => handleSelectOrder(order.id)}
                  className={`bg-white rounded-[16px] border border-[#EEEEEA] p-4 cursor-pointer transition-all duration-200 hover:shadow-[0_8px_32px_rgba(0,0,0,0.12)] hover:-translate-y-1 ${selectedOrderId === order.id ? 'ring-2 ring-[#2E7D32]' : ''}`}
                  style={{ borderLeftWidth: '4px', borderLeftColor: statusColors[order.status] }}>
                  <div className="flex items-start justify-between mb-2">
                    <div><span className="text-[13px] font-mono font-semibold text-[#42423A]">{order.id}</span><span className="ml-2 text-[12px] text-[#BDBDB5]">{order.createdAt}</span></div>
                    <span className="text-[14px] font-mono font-semibold text-[#1A1A14]">{(order.totalAmount / 1000000).toFixed(1)}M FCFA</span>
                  </div>
                  <div className="mb-2">
                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded-[6px] text-[11px] font-semibold" style={{ backgroundColor: statusBgColors[order.status], color: statusColors[order.status] }}>
                      {(() => { const Icon = statusConfig[order.status].icon; return <Icon className="w-3 h-3" />; })()}{order.status}
                    </span>
                  </div>
                  <p className="text-[13px] text-[#42423A] mb-1">{order.products.map(p => `${p.name} \u00d7 ${p.quantity}`).join(', ')}</p>
                  <div className="flex items-center justify-between"><span className="text-[12px] text-[#75756B]">{order.producer.name}</span><span className="text-[11px] text-[#75756B]">{order.originCity} \u2192 {order.destinationCity}</span></div>
                  <div className="mt-3 h-1.5 bg-[#EEEEEA] rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${progressPercent}%` }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }} className="h-full bg-[#81C784] rounded-full" />
                  </div>
                  <p className="text-[11px] text-[#75756B] mt-1">{completedSteps}/{timelineSteps.length} \u00e9tapes</p>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Order Detail */}
          <div className={`${mobileDetail ? 'block' : 'hidden lg:block'} flex-1`}>
            <AnimatePresence mode="wait">
              <motion.div key={selectedOrder.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
                className="bg-white rounded-[16px] border border-[#EEEEEA] overflow-hidden">
                {/* Header */}
                <div className="p-6 border-b border-[#EEEEEA]">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <button className="lg:hidden p-1 text-[#75756B]" onClick={() => setMobileDetail(false)}><ChevronLeft className="w-5 h-5" /></button>
                      <span className="font-mono text-[20px] font-semibold text-[#1A1A14]">{selectedOrder.id}</span>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => setShowInvoice('proforma')} className="px-3 py-2 text-[12px] border border-[#EEEEEA] text-[#42423A] rounded-[10px] hover:bg-[#F5F5F0] flex items-center gap-1">
                        <FileText className="w-3.5 h-3.5" /> Facture proforma
                      </button>
                      {selectedOrder.status === 'Livr\u00e9e' && (
                        <button onClick={() => setShowInvoice('final')} className="px-3 py-2 text-[12px] border border-[#EEEEEA] text-[#42423A] rounded-[10px] hover:bg-[#F5F5F0] flex items-center gap-1">
                          <FileText className="w-3.5 h-3.5" /> Facture
                        </button>
                      )}
                    </div>
                  </div>
                  <h2 className="text-[20px] font-semibold text-[#1A1A14]">{selectedOrder.products.map(p => p.name).join(' + ')}</h2>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-[6px] text-[13px] font-semibold" style={{ backgroundColor: statusBgColors[selectedOrder.status], color: statusColors[selectedOrder.status] }}>
                      {(() => { const Icon = statusConfig[selectedOrder.status].icon; return <Icon className="w-4 h-4" />; })()}{selectedOrder.status}
                    </span>
                    <span className="text-[13px] text-[#75756B]">Initi\u00e9e le {selectedOrder.createdAt}</span>
                  </div>
                </div>

                {/* Timeline */}
                <div className="p-6 border-b border-[#EEEEEA]">
                  <h3 className="text-[12px] font-semibold text-[#75756B] uppercase tracking-wider mb-6">Suivi de la commande</h3>
                  <div className="relative">
                    <div className="absolute top-[11px] left-0 right-0 h-0.5 bg-[#EEEEEA]" />
                    <div className="absolute top-[11px] left-0 h-0.5 bg-[#81C784] transition-all duration-1000" style={{ width: `${Math.max(0, ((completedSteps - 1) / (timelineSteps.length - 1)) * 100)}%` }} />
                    <div className="relative flex justify-between">
                      {timelineSteps.map((step, idx) => {
                        const te = selectedOrder.timeline.find(t => t.status === step);
                        const isComp = te?.completed ?? false;
                        const isCurr = te?.current ?? false;
                        return (
                          <div key={step} className="flex flex-col items-center">
                            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ duration: 0.3, delay: idx * 0.1, ease: [0.34, 1.56, 0.64, 1] as [number, number, number, number] }}
                              className={`w-6 h-6 rounded-full flex items-center justify-center border-2 z-10 ${isComp ? 'bg-[#388E3C] border-[#388E3C]' : isCurr ? 'bg-[#EF6C00] border-[#EF6C00]' : 'bg-white border-[#BDBDB5]'}`}>
                              {isComp && <Check className="w-3.5 h-3.5 text-white" />}
                              {isCurr && <div className="w-2 h-2 bg-white rounded-full" />}
                            </motion.div>
                            <span className={`mt-2 text-[11px] font-medium ${isComp || isCurr ? 'text-[#1A1A14]' : 'text-[#BDBDB5]'}`}>{step}</span>
                            {te?.date && <span className="text-[10px] text-[#75756B] font-mono">{te.date}</span>}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Products */}
                <div className="p-6 border-b border-[#EEEEEA]">
                  <h3 className="text-[12px] font-semibold text-[#75756B] uppercase tracking-wider mb-4">Produits command\u00e9s</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="bg-[#F5F5F0]">
                          <th className="text-left text-[11px] font-semibold text-[#75756B] uppercase tracking-wider px-3 py-2 rounded-tl-[6px]">Produit</th>
                          <th className="text-right text-[11px] font-semibold text-[#75756B] uppercase tracking-wider px-3 py-2">Quantit\u00e9</th>
                          <th className="text-right text-[11px] font-semibold text-[#75756B] uppercase tracking-wider px-3 py-2">Prix unit.</th>
                          <th className="text-right text-[11px] font-semibold text-[#75756B] uppercase tracking-wider px-3 py-2 rounded-tr-[6px]">Sous-total</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedOrder.products.map((p, i) => (
                          <tr key={i} className="border-b border-[#EEEEEA] hover:bg-[#E8F5E9]/50 transition-colors">
                            <td className="px-3 py-3"><div className="flex items-center gap-2"><img src={p.image} alt={p.name} className="w-10 h-10 rounded-[6px] object-cover" /><span className="text-[13px] text-[#42423A] font-medium">{p.name}</span></div></td>
                            <td className="px-3 py-3 text-[13px] text-[#42423A] text-right font-mono">{p.quantity.toLocaleString()} {p.unit}</td>
                            <td className="px-3 py-3 text-[13px] text-[#42423A] text-right font-mono">{p.unitPrice.toLocaleString()} FCFA</td>
                            <td className="px-3 py-3 text-[13px] text-[#1A1A14] text-right font-mono font-semibold">{p.total.toLocaleString()} FCFA</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="mt-4 space-y-1 max-w-[280px] ml-auto">
                    <div className="flex justify-between text-[13px]"><span className="text-[#75756B]">Sous-total</span><span className="font-mono">{selectedOrder.totalAmount.toLocaleString()} FCFA</span></div>
                    <div className="flex justify-between text-[13px]"><span className="text-[#75756B]">Commission ({selectedOrder.commissionRate}%)</span><span className="font-mono text-[#D32F2F]">-{selectedOrder.commission.toLocaleString()} FCFA</span></div>
                    <div className="flex justify-between text-[13px]"><span className="text-[#75756B]">Transport</span><span className="font-mono">{selectedOrder.transport.toLocaleString()} FCFA</span></div>
                    <div className="flex justify-between text-[16px] font-semibold border-t border-[#EEEEEA] pt-2"><span className="text-[#1A1A14]">Total</span><span className="font-mono text-[#2E7D32]">{selectedOrder.grandTotal.toLocaleString()} FCFA</span></div>
                  </div>
                </div>

                {/* Parties */}
                <div className="p-6 border-b border-[#EEEEEA]">
                  <h3 className="text-[12px] font-semibold text-[#75756B] uppercase tracking-wider mb-4">Parties</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-[#E8F5E9] rounded-[10px] p-4">
                      <div className="flex items-center gap-3 mb-3">
                        <img src={selectedOrder.producer.avatar} alt="" className="w-10 h-10 rounded-full object-cover" />
                        <div><p className="text-[14px] font-semibold text-[#1A1A14]">{selectedOrder.producer.name}</p><span className="text-[11px] px-2 py-0.5 bg-[#2E7D32] text-white rounded-full">Producteur</span></div>
                      </div>
                      <div className="space-y-1 text-[12px] text-[#75756B]">
                        <div className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" />{selectedOrder.producer.location}</div>
                        <div className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5" />{selectedOrder.producer.phone}</div>
                      </div>
                    </div>
                    <div className="bg-[#E3F2FD] rounded-[10px] p-4">
                      <div className="flex items-center gap-3 mb-3">
                        <img src={selectedOrder.distributor.avatar} alt="" className="w-10 h-10 rounded-full object-cover" />
                        <div><p className="text-[14px] font-semibold text-[#1A1A14]">{selectedOrder.distributor.name}</p><span className="text-[11px] px-2 py-0.5 bg-[#1565C0] text-white rounded-full">Distributeur</span></div>
                      </div>
                      <div className="space-y-1 text-[12px] text-[#75756B]">
                        <div className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" />{selectedOrder.distributor.location}</div>
                        <div className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5" />{selectedOrder.distributor.phone}</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Map */}
                <div className="p-6 border-b border-[#EEEEEA]">
                  <h3 className="text-[12px] font-semibold text-[#75756B] uppercase tracking-wider mb-4">Livraison</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4 text-[13px]">
                    <div><p className="text-[#75756B] mb-1">Retrait</p><p className="text-[#42423A] font-medium">{selectedOrder.pickupAddress}</p></div>
                    <div><p className="text-[#75756B] mb-1">Livraison</p><p className="text-[#42423A] font-medium">{selectedOrder.deliveryAddress}</p></div>
                    <div><p className="text-[#75756B] mb-1">Transporteur</p><p className="text-[#42423A] font-medium flex items-center gap-1"><Truck className="w-4 h-4 text-[#1565C0]" />{selectedOrder.transporter}</p></div>
                    <div><p className="text-[#75756B] mb-1">N\u00b0 Tracking</p><p className="font-mono text-[#42423A]">{selectedOrder.trackingNumber || '\u2014'}</p></div>
                  </div>
                  <div className="h-[200px] rounded-[10px] overflow-hidden border border-[#EEEEEA]">
                    <MapContainer center={selectedOrder.route.length > 0 ? [selectedOrder.route[0].lat, selectedOrder.route[0].lng] : [4, 10]} zoom={6} style={{ height: '100%', width: '100%' }} scrollWheelZoom={false}>
                      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution='&copy; OSM' />
                      {selectedOrder.route.map((point, i) => <Marker key={i} position={[point.lat, point.lng]} />)}
                      {selectedOrder.route.length > 1 && <Polyline positions={selectedOrder.route.map(p => [p.lat, p.lng])} color="#2E7D32" weight={3} dashArray="8 4" />}
                    </MapContainer>
                  </div>
                </div>

                {/* Payment */}
                <div className="p-6 border-b border-[#EEEEEA]">
                  <h3 className="text-[12px] font-semibold text-[#75756B] uppercase tracking-wider mb-4">Paiement</h3>
                  <div className="space-y-3">
                    {selectedOrder.payments.map((p, i) => (
                      <div key={i} className="flex items-center justify-between p-3 bg-[#F5F5F0] rounded-[10px]">
                        <div className="flex items-center gap-3">
                          <span className={`w-2 h-2 rounded-full ${p.status === 'Pay\u00e9' ? 'bg-[#388E3C]' : p.status === 'En attente' ? 'bg-[#F9A825]' : 'bg-[#BDBDB5]'}`} />
                          <div><p className="text-[13px] font-medium text-[#42423A]">{p.type}</p>{p.method && <p className="text-[11px] text-[#75756B]">{p.method}</p>}</div>
                        </div>
                        <div className="text-right">
                          <p className="text-[13px] font-mono font-semibold text-[#1A1A14]">{p.amount.toLocaleString()} FCFA</p>
                          <span className={`text-[11px] px-2 py-0.5 rounded-[6px] font-semibold ${p.status === 'Pay\u00e9' ? 'bg-[#E8F5E9] text-[#388E3C]' : p.status === 'En attente' ? 'bg-[#FFF8E1] text-[#F9A825]' : 'bg-[#F5F5F0] text-[#75756B]'}`}>{p.status}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="p-6">
                  <div className="flex flex-wrap gap-3">
                    {selectedOrder.status === 'En attente' && (
                      <><button className="px-6 py-3 bg-[#2E7D32] text-white font-semibold rounded-[10px] hover:bg-[#1B5E20] transition-colors">Confirmer la commande</button>
                      <button className="px-6 py-3 bg-[#1565C0] text-white font-semibold rounded-[10px] hover:bg-[#0D47A1] transition-colors">N\u00e9gocier les termes</button></>
                    )}
                    {selectedOrder.status === 'N\u00e9gociation' && (
                      <><button className="px-6 py-3 bg-[#1565C0] text-white font-semibold rounded-[10px] hover:bg-[#0D47A1] transition-colors">Envoyer un message</button>
                      <button className="px-6 py-3 border border-[#EEEEEA] text-[#42423A] font-semibold rounded-[10px] hover:bg-[#F5F5F0] transition-colors">Proposer un prix</button></>
                    )}
                    {selectedOrder.status === 'Confirm\u00e9e' && (
                      <button className="px-6 py-3 bg-[#2E7D32] text-white font-semibold rounded-[10px] hover:bg-[#1B5E20] transition-colors">Marquer en pr\u00e9paration</button>
                    )}
                    {selectedOrder.status === 'En pr\u00e9paration' && (
                      <button className="px-6 py-3 bg-[#2E7D32] text-white font-semibold rounded-[10px] hover:bg-[#1B5E20] transition-colors">Marquer comme exp\u00e9di\u00e9e</button>
                    )}
                    {selectedOrder.status === 'Exp\u00e9di\u00e9e' && (
                      <><button className="px-6 py-3 bg-[#2E7D32] text-white font-semibold rounded-[10px] hover:bg-[#1B5E20] transition-colors">Confirmer la r\u00e9ception</button>
                      <button className="px-6 py-3 bg-[#F9A825] text-white font-semibold rounded-[10px] hover:bg-[#EF6C00] transition-colors">Signaler un probl\u00e8me</button></>
                    )}
                    {selectedOrder.status === 'Livr\u00e9e' && (
                      <><button onClick={() => setShowRating(true)} className="px-6 py-3 bg-[#F9A825] text-white font-semibold rounded-[10px] hover:bg-[#EF6C00] transition-colors flex items-center gap-2">
                        <Star className="w-4 h-4" /> \u00c9valuer
                      </button><button onClick={() => setShowInvoice('final')} className="px-6 py-3 border border-[#EEEEEA] text-[#42423A] font-semibold rounded-[10px] hover:bg-[#F5F5F0] transition-colors flex items-center gap-2">
                        <Download className="w-4 h-4" /> T\u00e9l\u00e9charger
                      </button></>
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showRating && <RatingModal order={selectedOrder} onClose={() => setShowRating(false)} />}
        {showInvoice && <InvoiceModal order={selectedOrder} type={showInvoice} onClose={() => setShowInvoice(null)} />}
      </AnimatePresence>
    </div>
  );
}
