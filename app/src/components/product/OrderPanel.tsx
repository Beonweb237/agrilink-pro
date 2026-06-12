import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Minus,
  Plus,
  FileText,
  MessageCircle,
  Heart,
  ShieldCheck,
  Truck,
  RotateCcw,
} from 'lucide-react';
import type { Product } from '@/data/mockData';
import { cn } from '@/lib/utils';

interface OrderPanelProps {
  product: Product;
}

const BULK_TIERS = [
  { minQty: 1, maxQty: 2, discount: 0 },
  { minQty: 3, maxQty: 5, discount: 0.05 },
  { minQty: 6, maxQty: 10, discount: 0.1 },
  { minQty: 11, maxQty: Infinity, discount: 0.15 },
];

export default function OrderPanel({ product }: OrderPanelProps) {
  const [quantity, setQuantity] = useState(product.moq);
  const [favorited, setFavorited] = useState(false);

  const step = 100;

  const currentTier = BULK_TIERS.find(
    (t) => quantity >= t.minQty && quantity <= t.maxQty
  ) || BULK_TIERS[0];

  const unitPrice = Math.round(product.price * (1 - currentTier.discount));
  const total = unitPrice * quantity;

  const decrement = () => setQuantity((q) => Math.max(product.moq, q - step));
  const increment = () => setQuantity((q) => q + step);

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{
        duration: 0.5,
        delay: 0.3,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      }}
      className="bg-white rounded-radius-xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.08)] sticky top-[100px]"
    >
      <div className="mb-5">
        <span className="font-mono text-mono-lg font-medium text-gray-900">
          {unitPrice.toLocaleString('fr-FR')} FCFA
        </span>
        <span className="text-body-sm text-gray-500"> / {product.unit}</span>
        {currentTier.discount > 0 && (
          <div className="mt-1 inline-flex px-2 py-0.5 text-label font-semibold bg-[#E8F5E9] text-[#2E7D32] rounded-radius-sm">
            -{(currentTier.discount * 100).toFixed(0)}% volume
          </div>
        )}
      </div>

      <div className="mb-5">
        <label className="text-body-sm font-semibold text-gray-700 mb-2 block">
          Quantité ({product.unit})
        </label>
        <div className="flex items-center gap-0 border border-gray-100 rounded-radius-md overflow-hidden">
          <button
            onClick={decrement}
            disabled={quantity <= product.moq}
            className="p-3 text-gray-500 hover:bg-mint hover:text-leaf disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent transition-colors"
          >
            <Minus className="w-4 h-4" />
          </button>
          <input
            type="number"
            value={quantity}
            onChange={(e) => {
              const val = parseInt(e.target.value) || product.moq;
              setQuantity(Math.max(product.moq, val));
            }}
            className="flex-1 text-center py-3 text-body-md font-semibold text-gray-900 bg-cream border-x border-gray-100 outline-none"
            min={product.moq}
            step={step}
          />
          <button
            onClick={increment}
            className="p-3 text-gray-500 hover:bg-mint hover:text-leaf transition-colors"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
        <p className="text-body-xs text-gray-500 mt-1.5">
          MOQ minimum: {product.moq} {product.unit}
        </p>
      </div>

      <div className="mb-5 p-3 bg-cream rounded-radius-md">
        <p className="text-label font-semibold text-gray-700 mb-2 uppercase">
          Prix dégressifs
        </p>
        <div className="space-y-1.5">
          {BULK_TIERS.map((tier, i) => {
            const tierPrice = Math.round(product.price * (1 - tier.discount));
            const label =
              tier.maxQty === Infinity
                ? `${tier.minQty}+`
                : `${tier.minQty}-${tier.maxQty}`;
            const isActive =
              quantity >= tier.minQty && quantity <= tier.maxQty;
            return (
              <div
                key={i}
                className={cn(
                  'flex items-center justify-between text-body-sm px-2 py-1 rounded-radius-sm transition-colors',
                  isActive ? 'bg-white shadow-sm' : ''
                )}
              >
                <span className={isActive ? 'text-leaf font-medium' : 'text-gray-500'}>
                  {label} {product.unit}
                </span>
                <span className={cn(
                  'font-mono',
                  isActive
                    ? 'text-gray-900 font-medium'
                    : 'text-gray-500 line-through'
                )}>
                  {tierPrice.toLocaleString('fr-FR')} FCFA
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mb-5 p-4 bg-mint rounded-radius-md">
        <div className="flex items-center justify-between">
          <span className="text-body-sm text-gray-500">Total estimé</span>
          <motion.span
            key={total}
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3 }}
            className="font-mono text-heading-lg font-semibold text-leaf"
          >
            {total.toLocaleString('fr-FR')} FCFA
          </motion.span>
        </div>
      </div>

      <div className="space-y-2.5">
        <button className="w-full flex items-center justify-center gap-2 py-3.5 text-body-md font-semibold text-white bg-leaf hover:bg-forest rounded-radius-md transition-all duration-200 hover:shadow-[0_4px_16px_rgba(27,94,32,0.25)] active:scale-[0.98]">
          <FileText className="w-5 h-5" />
          Demander un devis
        </button>

        <button className="w-full flex items-center justify-center gap-2 py-3 text-body-md font-semibold text-white bg-trust hover:bg-trust-dark rounded-radius-md transition-all duration-200 hover:shadow-[0_4px_16px_rgba(21,101,192,0.25)] active:scale-[0.98]">
          <MessageCircle className="w-5 h-5" />
          Contacter le producteur
        </button>

        <button
          onClick={() => setFavorited(!favorited)}
          className={cn(
            'w-full flex items-center justify-center gap-2 py-3 text-body-md font-medium rounded-radius-md transition-all duration-200 active:scale-[0.98]',
            favorited
              ? 'bg-red/10 text-red'
              : 'text-gray-700 hover:bg-mint hover:text-leaf border border-gray-100'
          )}
        >
          <Heart className={cn('w-5 h-5', favorited && 'fill-red text-red')} />
          {favorited ? 'Ajouté à ma liste' : 'Ajouter à ma liste'}
        </button>
      </div>

      <div className="mt-5 pt-5 border-t border-gray-100 grid grid-cols-3 gap-2">
        {[
          { icon: ShieldCheck, label: 'Paiement sécurisé' },
          { icon: Truck, label: 'Livraison suivie' },
          { icon: RotateCcw, label: 'Retour sous 7j' },
        ].map(({ icon: Icon, label }) => (
          <div key={label} className="flex flex-col items-center text-center gap-1">
            <Icon className="w-5 h-5 text-gray-400" />
            <span className="text-body-xs text-gray-500 whitespace-pre-line">
              {label}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
