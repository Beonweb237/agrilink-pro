import { useState } from 'react';
import { Link } from 'react-router';
import { motion } from 'framer-motion';
import { Heart, MapPin, Star, Building2, Package } from 'lucide-react';
import type { Product } from '@/data/mockData';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
  index: number;
}

export default function ProductCard({ product, index }: ProductCardProps) {
  const [favorited, setFavorited] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  const stockBadge =
    product.stock > 1000
      ? { label: 'En stock', className: 'bg-[#E8F5E9] text-[#2E7D32]' }
      : product.stock > 0
        ? { label: 'Stock limité', className: 'bg-[#FFF8E1] text-[#F9A825]' }
        : { label: 'Rupture', className: 'bg-[#FFEBEE] text-[#D32F2F]' };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay: index * 0.06,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      }}
      whileHover={{ y: -4 }}
      className="group bg-white rounded-radius-lg shadow-card hover:shadow-card-hover transition-shadow duration-200 overflow-hidden flex flex-col"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-t-radius-lg">
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          onLoad={() => setImgLoaded(true)}
          className={cn(
            'w-full h-full object-cover transition-transform duration-300 group-hover:scale-105',
            imgLoaded ? 'opacity-100' : 'opacity-0'
          )}
        />
        {!imgLoaded && (
          <div className="absolute inset-0 bg-gray-100 animate-pulse" />
        )}

        <span className="absolute top-3 left-3 px-3 py-1 text-label font-semibold uppercase bg-white/90 backdrop-blur-sm text-leaf border border-leaf/20 rounded-radius-sm">
          {product.filiere}
        </span>

        <span
          className={cn(
            'absolute top-3 right-14 px-3 py-1 text-label font-semibold uppercase rounded-radius-sm',
            stockBadge.className
          )}
        >
          {stockBadge.label}
        </span>

        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setFavorited(!favorited);
          }}
          className="absolute top-3 right-3 w-9 h-9 flex items-center justify-center rounded-full bg-white/90 backdrop-blur-sm hover:bg-white transition-colors"
        >
          <motion.div
            animate={favorited ? { scale: [1, 1.2, 1] } : { scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <Heart
              className={cn(
                'w-5 h-5 transition-colors',
                favorited ? 'fill-red text-red' : 'text-gray-300'
              )}
            />
          </motion.div>
        </button>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-display font-semibold text-heading-md text-gray-900 line-clamp-2 mb-2">
          {product.name}
        </h3>

        <div className="flex items-center gap-1.5 mb-1">
          <Building2 className="w-3.5 h-3.5 text-gray-500" />
          <span className="text-body-sm text-gray-500 truncate">
            {product.producerName}
          </span>
        </div>

        <div className="flex items-center gap-1.5 mb-3">
          <MapPin className="w-3.5 h-3.5 text-gray-300" />
          <span className="text-body-sm text-gray-500">
            {product.producerLocation}
          </span>
        </div>

        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={cn(
                  'w-4 h-4',
                  i < Math.floor(product.rating)
                    ? 'fill-amber text-amber'
                    : i < product.rating
                      ? 'fill-amber/50 text-amber'
                      : 'text-gray-100'
                )}
              />
            ))}
          </div>
          <span className="text-body-sm font-medium text-gray-700">
            {product.rating}
          </span>
          <span className="text-body-sm text-gray-300">
            ({product.reviewCount} avis)
          </span>
        </div>

        <div className="mt-auto space-y-2">
          <div className="flex items-baseline gap-1">
            <span className="font-mono text-mono-lg font-medium text-gray-900">
              {product.price.toLocaleString('fr-FR')}
            </span>
            <span className="text-body-sm text-gray-500">FCFA/{product.unit}</span>
          </div>

          <div className="flex items-center gap-2">
            <Package className="w-3.5 h-3.5 text-gray-300" />
            <span className="text-body-sm text-gray-500">
              Stock: {product.stock >= 1000
                ? `${(product.stock / 1000).toFixed(0)} tonnes`
                : `${product.stock} ${product.unit}`}
            </span>
          </div>

          <span className="inline-flex items-center px-2.5 py-0.5 text-label font-semibold uppercase bg-[#E3F2FD] text-[#1565C0] rounded-radius-sm">
            MOQ: {product.moq} {product.unit}
          </span>

          <div className="flex items-center gap-2 pt-2">
            <Link
              to={`/marketplace/${product.id}`}
              className="flex-1 text-center py-2 text-body-sm font-medium text-leaf hover:bg-mint rounded-radius-md transition-colors"
            >
              Voir détails
            </Link>
            <button className="flex-1 py-2 text-body-sm font-semibold text-white bg-leaf hover:bg-forest rounded-radius-md transition-all duration-200 hover:shadow-[0_4px_16px_rgba(27,94,32,0.25)] active:scale-[0.98]">
              Ajouter
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
