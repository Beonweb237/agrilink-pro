import { useMemo } from 'react';
import { Link } from 'react-router';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { products as allProducts, type Product } from '@/data/mockData';

interface RelatedProductsProps {
  currentProduct: Product;
}

export default function RelatedProducts({ currentProduct }: RelatedProductsProps) {
  const related = useMemo(() => {
    const sameProducer = allProducts.filter(
      (p) => p.producerId === currentProduct.producerId && p.id !== currentProduct.id
    );
    const sameFiliere = allProducts.filter(
      (p) => p.filiere === currentProduct.filiere && p.id !== currentProduct.id && p.producerId !== currentProduct.producerId
    );
    const others = allProducts.filter(
      (p) =>
        p.id !== currentProduct.id &&
        p.producerId !== currentProduct.producerId &&
        p.filiere !== currentProduct.filiere
    );
    return [...sameProducer, ...sameFiliere, ...others].slice(0, 4);
  }, [currentProduct]);

  if (related.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      className="mt-5"
    >
      <h3 className="font-display font-semibold text-heading-md text-gray-900 mb-4">
        Produits similaires
      </h3>

      <div className="space-y-3">
        {related.map((product, i) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.1 * i }}
          >
            <Link
              to={`/marketplace/${product.id}`}
              className="flex gap-3 bg-white rounded-radius-lg p-3 border border-gray-100 hover:border-leaf/30 hover:shadow-card transition-all duration-200 group"
            >
              <img
                src={product.images[0]}
                alt={product.name}
                loading="lazy"
                className="w-16 h-16 rounded-radius-md object-cover shrink-0"
              />
              <div className="flex-1 min-w-0">
                <h4 className="text-body-sm font-semibold text-gray-900 truncate group-hover:text-leaf transition-colors">
                  {product.name}
                </h4>
                <p className="text-body-xs text-gray-500 truncate">
                  {product.producerName}
                </p>
                <div className="flex items-center justify-between mt-1.5">
                  <span className="font-mono text-mono-sm font-medium text-gray-900">
                    {product.price.toLocaleString('fr-FR')} FCFA
                  </span>
                  <div className="flex items-center gap-0.5">
                    <Star className="w-3 h-3 fill-amber text-amber" />
                    <span className="text-body-xs text-gray-500">
                      {product.rating}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
