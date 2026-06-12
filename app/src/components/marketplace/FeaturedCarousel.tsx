import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router';
import { motion } from 'framer-motion';
import { Sparkles, ChevronLeft, ChevronRight, Star, MapPin } from 'lucide-react';
import type { Product } from '@/data/mockData';

interface FeaturedCarouselProps {
  products: Product[];
}

export default function FeaturedCarousel({ products }: FeaturedCarouselProps) {
  const featured = products.slice(0, 6);
  const [current, setCurrent] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % Math.max(1, featured.length - 3));
  }, [featured.length]);

  const prev = () => {
    setCurrent((p) => Math.max(0, p - 1));
  };

  useEffect(() => {
    if (isDragging) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [isDragging, next]);

  if (featured.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
      className="mb-8"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-purple" />
          <h2 className="font-display font-semibold text-heading-md text-gray-900">
            Produits en vedette
          </h2>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={prev}
            disabled={current === 0}
            className="p-1.5 rounded-radius-md text-gray-500 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={next}
            disabled={current >= featured.length - 4}
            className="p-1.5 rounded-radius-md text-gray-500 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div
        className="overflow-hidden"
        onMouseDown={() => setIsDragging(true)}
        onMouseUp={() => setIsDragging(false)}
        onMouseLeave={() => setIsDragging(false)}
        onTouchStart={() => setIsDragging(true)}
        onTouchEnd={() => setIsDragging(false)}
      >
        <motion.div
          className="flex gap-4"
          animate={{ x: -current * (280 + 16) }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
        >
          {featured.map((product) => (
            <Link
              key={product.id}
              to={`/marketplace/${product.id}`}
              className="min-w-[280px] max-w-[280px] bg-white rounded-radius-lg shadow-card hover:shadow-card-hover transition-all duration-200 overflow-hidden group"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute top-2 left-2 px-2 py-0.5 text-label font-semibold uppercase bg-[#F3E5F5] text-purple rounded-radius-sm">
                  En vedette
                </span>
              </div>
              <div className="p-3">
                <span className="text-label font-semibold uppercase text-leaf">
                  {product.filiere}
                </span>
                <h3 className="font-display font-semibold text-body-md text-gray-900 mt-1 truncate">
                  {product.name}
                </h3>
                <div className="flex items-center gap-1 mt-1">
                  <MapPin className="w-3 h-3 text-gray-300" />
                  <span className="text-body-xs text-gray-500">
                    {product.producerLocation}
                  </span>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-amber text-amber" />
                    <span className="text-body-sm font-medium text-gray-700">
                      {product.rating}
                    </span>
                  </div>
                  <span className="font-mono text-mono-md font-medium text-gray-900">
                    {product.price.toLocaleString('fr-FR')} FCFA
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}
