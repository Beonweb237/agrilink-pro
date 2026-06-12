import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShoppingCart,
  ChevronRight,
  X,
  Truck,
  Phone,
  Mail,
  Package,
  FileText,
  CheckCircle2,
  CreditCard,
  ShieldCheck,
} from 'lucide-react';
import { orders as allOrders } from '@/data/mockData';
import type { Order } from '@/data/mockData';

interface OrdersTabProps {
  lang: 'fr' | 'en';
  onOrderClick: (orderId: string) => void;
  detailOrderId: string | null;
  onCloseDetail: () => void;
}

const statusConfig: Record<string, { bg: string; text: string; label: string; labelEn: string; dot: string }> = {
  pending: { bg: 'bg-amber-light', text: 'text-amber', label: 'En attente', labelEn: 'Pending', dot: 'bg-amber' },
  confirmed: { bg: 'bg-trust-bg', text: 'text-trust', label: 'Confirmée', labelEn: 'Confirmed', dot: 'bg-trust' },
  in_transit: { bg: 'bg-orange-50', text: 'text-orange', label: 'En préparation', labelEn: 'In preparation', dot: 'bg-orange' },
  delivered: { bg: 'bg-mint', text: 'text-green-status', label: 'Livrée', labelEn: 'Delivered', dot: 'bg-green-status' },
  cancelled: { bg: 'bg-red-light', text: 'text-red', label: 'Annulée', labelEn: 'Cancelled', dot: 'bg-red' },
};

const timelineSteps = [
  { key: 'quote', fr: 'Devis', en: 'Quote', icon: FileText },
  { key: 'confirmed', fr: 'Confirmée', en: 'Confirmed', icon: CheckCircle2 },
  { key: 'preparation', fr: 'En préparation', en: 'Preparation', icon: Package },
  { key: 'shipped', fr: 'Expédiée', en: 'Shipped', icon: Truck },
  { key: 'delivered', fr: 'Livrée', en: 'Delivered', icon: CheckCircle2 },
  { key: 'paid', fr: 'Payée', en: 'Paid', icon: CreditCard },
];

function OrderDrawer({ order, onClose, lang }: { order: Order; onClose: () => void; lang: 'fr' | 'en' }) {
  const t = (fr: string, en: string) => lang === 'fr' ? fr : en;
  const sc = statusConfig[order.status] || statusConfig.pending;

  const statusIndex = useMemo(() => {
    const map: Record<string, number> = { pending: 0, confirmed: 1, in_transit: 2, delivered: 3, cancelled: -1 };
    return map[order.status] ?? 0;
  }, [order.status]);

  const getStepState = (stepIdx: number) => {
    if (order.status === 'cancelled') return 'cancelled';
    if (stepIdx < statusIndex) return 'completed';
    if (stepIdx === statusIndex) return 'current';
    return 'pending';
  };

  const actionsForStatus: Record<string, { label: string; labelEn: string; variant: string }[]> = {
    pending: [
      { label: 'Confirmer la commande', labelEn: 'Confirm order', variant: 'primary' },
      { label: 'Négocier', labelEn: 'Negotiate', variant: 'secondary' },
      { label: 'Refuser', labelEn: 'Decline', variant: 'danger' },
    ],
    confirmed: [
      { label: 'Marquer en préparation', labelEn: 'Mark in preparation', variant: 'primary' },
    ],
    in_transit: [
      { label: 'Marquer expédiée', labelEn: 'Mark shipped', variant: 'primary' },
    ],
    delivered: [
      { label: 'Marquer payée', labelEn: 'Mark paid', variant: 'primary' },
    ],
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          className="absolute right-0 top-0 bottom-0 w-full max-w-[480px] bg-white shadow-[0_0_64px_rgba(0,0,0,0.2)] overflow-y-auto"
          onClick={e => e.stopPropagation()}
        >
          {/* Header */}
          <div className="sticky top-0 z-10 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between">
            <div>
              <p className="text-mono-md font-medium text-gray-900">{order.id}</p>
              <p className="text-body-xs text-gray-500">{new Date(order.createdAt).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className={`inline-flex px-3 py-1 rounded-radius-sm text-label font-medium ${sc.bg} ${sc.text}`}>
                {lang === 'fr' ? sc.label : sc.labelEn}
              </span>
              <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-50 rounded-radius-md transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="p-6 space-y-6">
            {/* Status Timeline */}
            <div>
              <h3 className="font-display font-semibold text-heading-md text-gray-900 mb-4">{t('Statut', 'Status')}</h3>
              <div className="space-y-0">
                {timelineSteps.map((step, i) => {
                  const state = getStepState(i);
                  const Icon = step.icon;
                  return (
                    <div key={step.key} className="flex gap-3">
                      <div className="flex flex-col items-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          state === 'completed' ? 'bg-green-status' :
                          state === 'current' ? 'bg-orange ring-4 ring-orange/20' :
                          state === 'cancelled' ? 'bg-red' :
                          'bg-gray-100'
                        }`}>
                          <Icon className={`w-4 h-4 ${state === 'pending' ? 'text-gray-300' : 'text-white'}`} />
                        </div>
                        {i < timelineSteps.length - 1 && (
                          <div className={`w-0.5 h-8 ${state === 'completed' ? 'bg-green-status' : 'bg-gray-100'}`} />
                        )}
                      </div>
                      <div className="pt-1.5">
                        <p className={`text-body-sm font-medium ${state === 'pending' ? 'text-gray-400' : 'text-gray-900'}`}>
                          {lang === 'fr' ? step.fr : step.en}
                        </p>
                        {state === 'current' && (
                          <p className="text-body-xs text-orange mt-0.5">{t('En cours', 'In progress')}</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Products */}
            <div>
              <h3 className="font-display font-semibold text-heading-md text-gray-900 mb-4">{t('Produits commandés', 'Ordered Products')}</h3>
              <div className="space-y-3">
                {order.products.map((p, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded-radius-md">
                    <div className="w-12 h-12 rounded-radius-sm bg-gray-200 flex items-center justify-center">
                      <Package className="w-6 h-6 text-gray-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-body-sm font-medium text-gray-900">{p.name}</p>
                      <p className="text-body-xs text-gray-500">{p.quantity} x {p.price.toLocaleString('fr-FR')} FCFA</p>
                    </div>
                    <p className="text-mono-md font-medium text-gray-900">{(p.quantity * p.price).toLocaleString('fr-FR')} FCFA</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4">
                <span className="text-body-sm text-gray-500">{t('Total', 'Total')}</span>
                <span className="text-heading-md font-semibold text-gray-900">{order.totalAmount.toLocaleString('fr-FR')} FCFA</span>
              </div>
            </div>

            {/* Client Info */}
            <div>
              <h3 className="font-display font-semibold text-heading-md text-gray-900 mb-4">{t('Distributeur', 'Distributor')}</h3>
              <div className="bg-gray-50 rounded-radius-md p-4 flex items-start gap-3">
                <div className="w-12 h-12 rounded-full bg-forest flex items-center justify-center text-white font-semibold text-body-sm">
                  {order.buyerName.charAt(0)}
                </div>
                <div className="flex-1">
                  <p className="text-body-sm font-medium text-gray-900">{order.buyerName}</p>
                  <p className="text-body-xs text-gray-500">{t('Grossiste', 'Wholesaler')}</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1 text-body-xs text-gray-500"><Phone className="w-3 h-3" /> +237 6XX XXX XXX</span>
                    <span className="inline-flex items-center gap-1 text-body-xs text-gray-500"><Mail className="w-3 h-3" /> contact@example.cm</span>
                  </div>
                </div>
                <button className="px-3 py-1.5 text-body-xs font-medium text-leaf bg-mint rounded-radius-sm hover:bg-leaf hover:text-white transition-all">
                  {t('Contacter', 'Contact')}
                </button>
              </div>
            </div>

            {/* Payment */}
            <div>
              <h3 className="font-display font-semibold text-heading-md text-gray-900 mb-4">{t('Paiement', 'Payment')}</h3>
              <div className="bg-mint/50 rounded-radius-md p-4">
                <div className="flex items-center gap-2 mb-3">
                  <ShieldCheck className="w-5 h-5 text-green-status" />
                  <span className="text-body-sm font-medium text-green-status">{t('Sécurisé en escrow', 'Secured in escrow')}</span>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-body-sm">
                    <span className="text-gray-500">{t('Montant total', 'Total amount')}</span>
                    <span className="font-medium">{order.totalAmount.toLocaleString('fr-FR')} FCFA</span>
                  </div>
                  <div className="flex justify-between text-body-sm">
                    <span className="text-gray-500">{t('Acompte (30%)', 'Deposit (30%)')}</span>
                    <span className="font-medium">{Math.round(order.totalAmount * 0.3).toLocaleString('fr-FR')} FCFA</span>
                  </div>
                  <div className="flex justify-between text-body-sm">
                    <span className="text-gray-500">{t('Solde à la livraison', 'Balance on delivery')}</span>
                    <span className="font-medium">{Math.round(order.totalAmount * 0.7).toLocaleString('fr-FR')} FCFA</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            {order.status !== 'cancelled' && order.status !== 'delivered' && (
              <div>
                <h3 className="font-display font-semibold text-heading-md text-gray-900 mb-4">{t('Actions', 'Actions')}</h3>
                <div className="space-y-2">
                  {(actionsForStatus[order.status] || []).map((action) => (
                    <button
                      key={action.label}
                      className={`w-full py-3 rounded-radius-md text-body-sm font-semibold transition-all ${
                        action.variant === 'primary'
                          ? 'bg-leaf text-white hover:bg-forest'
                          : action.variant === 'danger'
                          ? 'bg-red-light text-red hover:bg-red hover:text-white'
                          : 'border border-gray-100 text-gray-700 hover:bg-mint hover:text-leaf hover:border-leaf'
                      }`}
                    >
                      {lang === 'fr' ? action.label : action.labelEn}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Proforma */}
            <button className="w-full flex items-center justify-center gap-2 py-3 border border-gray-100 rounded-radius-md text-body-sm text-gray-700 hover:bg-gray-50 transition-all">
              <FileText className="w-4 h-4" />
              {t('Générer facture proforma', 'Generate proforma invoice')}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function OrdersTab({ lang, onOrderClick, detailOrderId, onCloseDetail }: OrdersTabProps) {
  const t = (fr: string, en: string) => lang === 'fr' ? fr : en;
  const [activeFilter, setActiveFilter] = useState('all');

  const producerOrders = useMemo(() => allOrders.filter(o => o.sellerId === 'p1'), []);

  const filteredOrders = useMemo(() => {
    if (activeFilter === 'all') return producerOrders;
    return producerOrders.filter(o => o.status === activeFilter);
  }, [producerOrders, activeFilter]);

  const filters = [
    { key: 'all', label: t('Toutes', 'All'), count: producerOrders.length },
    { key: 'pending', label: t('En attente', 'Pending'), count: producerOrders.filter(o => o.status === 'pending').length },
    { key: 'confirmed', label: t('Confirmées', 'Confirmed'), count: producerOrders.filter(o => o.status === 'confirmed').length },
    { key: 'in_transit', label: t('En préparation', 'In prep'), count: producerOrders.filter(o => o.status === 'in_transit').length },
    { key: 'delivered', label: t('Livrées', 'Delivered'), count: producerOrders.filter(o => o.status === 'delivered').length },
    { key: 'cancelled', label: t('Annulées', 'Cancelled'), count: producerOrders.filter(o => o.status === 'cancelled').length },
  ];

  const selectedOrder = useMemo(() => producerOrders.find(o => o.id === detailOrderId), [producerOrders, detailOrderId]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="font-display font-bold text-heading-xl text-gray-900">{t('Commandes reçues', 'Received Orders')}</h2>
        <p className="text-body-sm text-gray-500 mt-1">{producerOrders.length} {t('commandes au total', 'total orders')}</p>
      </div>

      {/* Filter tabs */}
      <div className="flex flex-wrap gap-2">
        {filters.map(f => (
          <button
            key={f.key}
            onClick={() => setActiveFilter(f.key)}
            className={`px-4 py-2 rounded-radius-full text-body-sm font-medium transition-all ${
              activeFilter === f.key
                ? 'bg-leaf text-white'
                : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
            }`}
          >
            {f.label} ({f.count})
          </button>
        ))}
      </div>

      {/* Order Cards */}
      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {filteredOrders.map((order, i) => {
            const sc = statusConfig[order.status] || statusConfig.pending;
            return (
              <motion.div
                key={order.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                onClick={() => onOrderClick(order.id)}
                className="bg-white rounded-radius-lg border border-gray-100 p-5 cursor-pointer hover:shadow-card-hover hover:-translate-y-0.5 transition-all border-l-4"
                style={{ borderLeftColor: order.status === 'cancelled' ? '#D32F2F' : order.status === 'delivered' ? '#388E3C' : order.status === 'in_transit' ? '#EF6C00' : '#F9A825' }}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <span className="text-mono-md font-medium text-gray-900">{order.id}</span>
                      <span className={`inline-flex px-2.5 py-0.5 rounded-radius-sm text-label font-medium ${sc.bg} ${sc.text}`}>
                        {lang === 'fr' ? sc.label : sc.labelEn}
                      </span>
                    </div>
                    <p className="text-body-sm text-gray-500 mt-1">{order.buyerName}</p>
                    <p className="text-body-xs text-gray-400 mt-0.5">
                      {order.products.map(p => `${p.name} (${p.quantity})`).join(', ')}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-mono-md font-semibold text-gray-900">{order.totalAmount.toLocaleString('fr-FR')} FCFA</p>
                      <p className="text-body-xs text-gray-400">{new Date(order.createdAt).toLocaleDateString('fr-FR')}</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-300" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
        {filteredOrders.length === 0 && (
          <div className="text-center py-12 bg-white rounded-radius-lg border border-gray-100">
            <ShoppingCart className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-body-md text-gray-500">{t('Aucune commande', 'No orders')}</p>
          </div>
        )}
      </div>

      {/* Order Detail Drawer */}
      {selectedOrder && <OrderDrawer order={selectedOrder} onClose={onCloseDetail} lang={lang} />}
    </div>
  );
}
