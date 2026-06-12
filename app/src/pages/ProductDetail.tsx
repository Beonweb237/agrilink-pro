import { useMemo } from 'react';
import { useParams, Link, Navigate } from 'react-router';
import { motion } from 'framer-motion';
import {
  ChevronRight,
  CheckCircle,
  MapPin,
  Star,
  Package,
  Clock,
  Truck,
  ShieldCheck,
  Check,
  Banknote,
} from 'lucide-react';
import { products, producers } from '@/data/mockData';
import { cn } from '@/lib/utils';
import ImageGallery from '@/components/product/ImageGallery';
import OrderPanel from '@/components/product/OrderPanel';
import ReviewsSection from '@/components/product/ReviewsSection';
import ProducerCard from '@/components/product/ProducerCard';
import RelatedProducts from '@/components/product/RelatedProducts';

function getSpecs(product: typeof products[0]) {
  const specs: Record<string, string>[] = [
    { label: 'Filière', value: product.filiere },
    { label: 'Conditionnement', value: `Sacs de ${product.moq} ${product.unit}` },
    { label: 'Délai de livraison', value: '3-5 jours ouvrés' },
    { label: 'Zones de couverture', value: 'Toutes régions du Cameroun' },
    { label: 'Durée de conservation', value: '12 mois dans un lieu sec' },
  ];

  if (product.filiere === 'Café') {
    specs.push(
      { label: 'Variété', value: 'Arabica Typica' },
      { label: 'Altitude', value: '1 500 - 1 800 m' },
      { label: 'Process', value: 'Lavé (Washed)' },
      { label: 'Humidité', value: '10-12%' },
      { label: 'Score SCA', value: '84+' }
    );
  } else if (product.filiere === 'Cacao') {
    specs.push(
      { label: 'Variété', value: 'Forastero' },
      { label: 'Fermentation', value: '6 jours' },
      { label: 'Séchage', value: 'Au soleil' },
      { label: 'Humidité', value: '7-8%' }
    );
  } else if (['Mangue', 'Ananas', 'Banane', 'Avocat', 'Papaye', 'Citron', 'Orange'].includes(product.filiere)) {
    specs.push(
      { label: 'Origine', value: product.producerLocation },
      { label: 'Calibre', value: 'A/B' },
      { label: 'Maturité', value: 'Récolte à maturité' }
    );
  } else if (['Riz', 'Maïs', 'Soja', 'Haricot'].includes(product.filiere)) {
    specs.push(
      { label: 'Humidité', value: '<13%' },
      { label: 'Pureté', value: '>98%' }
    );
  } else {
    specs.push(
      { label: 'Origine', value: product.producerLocation },
      { label: 'Qualité', value: 'Premium' }
    );
  }

  if (product.certifications && product.certifications.length > 0) {
    specs.push({ label: 'Certification', value: product.certifications.join(', ') });
  }

  return specs;
}

const DELIVERY_ZONES = [
  'Adamaoua',
  'Centre (Yaoundé)',
  'Littoral (Douala)',
  'Ouest (Bafoussam)',
  'Nord-Ouest (Bamenda)',
  'Sud-Ouest',
  'Nord (Garoua)',
  'Extrême-Nord (Maroua)',
];

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();

  const product = useMemo(() => products.find((p) => p.id === id), [id]);
  const producer = useMemo(
    () => (product ? producers.find((p) => p.id === product.producerId) : null),
    [product]
  );

  if (!product) {
    return <Navigate to="/marketplace" replace />;
  }

  const specs = getSpecs(product);
  const galleryImages = Array.from({ length: 4 }, () => product.images[0]);

  return (
    <div className="min-h-[100dvh] pt-[72px] bg-cream">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <motion.nav
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex items-center gap-1.5 text-body-sm text-gray-500 mb-6 overflow-x-auto"
        >
          <Link to="/" className="hover:text-leaf transition-colors shrink-0">Accueil</Link>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" />
          <Link to="/marketplace" className="hover:text-leaf transition-colors shrink-0">Marketplace</Link>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" />
          <Link to="/marketplace" className="hover:text-leaf transition-colors shrink-0">{product.filiere}</Link>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" />
          <span className="text-gray-900 truncate font-medium">{product.name}</span>
        </motion.nav>

        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1 min-w-0">
            <ImageGallery images={galleryImages} productName={product.name} />

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }} className="mt-6">
              <span className="inline-flex px-3 py-1 text-label font-semibold uppercase bg-white border border-leaf text-leaf rounded-radius-sm mb-3">
                {product.filiere}
              </span>

              <h1 className="font-display font-bold text-heading-xl text-gray-900 mb-3">
                {product.name}
              </h1>

              <div className="flex items-center gap-2 mb-3">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={cn(
                        'w-5 h-5',
                        i < Math.floor(product.rating)
                          ? 'fill-amber text-amber'
                          : i < product.rating
                            ? 'fill-amber/50 text-amber'
                            : 'text-gray-100'
                      )}
                    />
                  ))}
                </div>
                <span className="text-body-md font-semibold text-gray-900">{product.rating}</span>
                <span className="text-body-sm text-gray-500">({product.reviewCount} avis)</span>
              </div>

              <div className="flex items-center gap-2 mb-2">
                <img src={product.producerAvatar} alt={product.producerName} className="w-8 h-8 rounded-full object-cover" />
                <span className="text-body-md font-medium text-gray-700">{product.producerName}</span>
                <CheckCircle className="w-4 h-4 text-sage" />
                <span className="text-body-sm text-sage">Producteur vérifié</span>
              </div>

              <div className="flex items-center gap-1.5 text-body-md text-gray-500">
                <MapPin className="w-4 h-4" />
                {product.producerLocation}, Cameroun
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.15 }} className="mt-8">
              <h2 className="font-display font-semibold text-heading-md text-gray-900 mb-4">
                Prix et disponibilité
              </h2>

              <div className="flex items-baseline gap-2 mb-3">
                <span className="font-display text-display-md font-bold text-gray-900">
                  {product.price.toLocaleString('fr-FR')}
                </span>
                <span className="text-body-lg text-gray-500">FCFA/{product.unit}</span>
              </div>

              <span className="inline-flex px-3 py-1 text-label font-semibold uppercase bg-[#FFF8E1] text-[#F9A825] rounded-radius-sm mr-2">
                MOQ minimum: {product.moq} {product.unit}
              </span>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 text-label font-semibold uppercase bg-[#E8F5E9] text-[#2E7D32] rounded-radius-sm">
                <Package className="w-3.5 h-3.5" />
                Stock disponible: {product.stock >= 1000 ? `${(product.stock / 1000).toFixed(0)} tonnes` : `${product.stock} ${product.unit}`}
              </span>

              <div className="mt-3 h-2 bg-gray-100 rounded-full overflow-hidden max-w-xs">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(100, (product.stock / 10000) * 100)}%` }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="h-full bg-sage rounded-full"
                />
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }} className="mt-8">
              <h2 className="font-display font-semibold text-heading-md text-gray-900 mb-3">
                Description du produit
              </h2>
              <p className="text-body-md text-gray-700 leading-relaxed">{product.description}</p>
              {product.certifications && product.certifications.length > 0 && (
                <div className="mt-3 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-leaf" />
                  <span className="text-body-sm text-gray-600">Certifié {product.certifications.join(', ')}</span>
                </div>
              )}
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.25 }} className="mt-8">
              <h2 className="font-display font-semibold text-heading-md text-gray-900 mb-4">Spécifications</h2>
              <div className="bg-white rounded-radius-md border border-gray-100 overflow-hidden">
                <table className="w-full">
                  <tbody>
                    {specs.map((spec, i) => (
                      <tr key={spec.label} className={cn('border-b border-gray-100 last:border-0', i % 2 === 1 ? 'bg-cream' : 'bg-white')}>
                        <td className="px-4 py-3 text-body-sm font-semibold text-gray-700 w-2/5">{spec.label}</td>
                        <td className="px-4 py-3 text-body-sm text-gray-900">{spec.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }} className="mt-8">
              <h2 className="font-display font-semibold text-heading-md text-gray-900 mb-4">Conditions de livraison</h2>
              <div className="bg-white rounded-radius-md border border-gray-100 p-5 space-y-4">
                <div>
                  <h3 className="text-body-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-leaf" />Zones de livraison
                  </h3>
                  <div className="grid grid-cols-2 gap-1.5">
                    {DELIVERY_ZONES.map((zone) => (
                      <div key={zone} className="flex items-center gap-1.5 text-body-sm text-gray-600">
                        <Check className="w-3.5 h-3.5 text-sage shrink-0" />{zone}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-gray-100">
                  <h3 className="text-body-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                    <Truck className="w-4 h-4 text-leaf" />Options de transport
                  </h3>
                  <div className="space-y-1.5">
                    {['Transporteur partenaire', 'Retrait sur place', 'Livraison express (48h)'].map((opt) => (
                      <div key={opt} className="flex items-center gap-1.5 text-body-sm text-gray-600">
                        <Check className="w-3.5 h-3.5 text-sage shrink-0" />{opt}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-gray-100">
                  <h3 className="text-body-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-leaf" />Délai et coût
                  </h3>
                  <p className="text-body-sm text-gray-600">
                    Frais de livraison estimés: <span className="font-medium text-gray-900">25 000 - 45 000 FCFA</span> selon destination
                  </p>
                  <p className="text-body-sm text-gray-600 mt-1">
                    Délai: <span className="font-medium text-gray-900">3 à 5 jours ouvrés</span> après confirmation
                  </p>
                </div>

                <div className="pt-3 border-t border-gray-100">
                  <h3 className="text-body-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                    <Banknote className="w-4 h-4 text-leaf" />Conditions de paiement
                  </h3>
                  <p className="text-body-sm text-gray-600">30% d&apos;acompte à la commande, solde à la livraison</p>
                </div>
              </div>
            </motion.div>

            <div id="reviews">
              <ReviewsSection rating={product.rating} reviewCount={product.reviewCount} />
            </div>

            <div className="lg:hidden mt-8">
              <OrderPanel product={product} />
            </div>
            {producer && (
              <div className="lg:hidden">
                <ProducerCard producer={producer} />
              </div>
            )}
            <div className="lg:hidden">
              <RelatedProducts currentProduct={product} />
            </div>
          </div>

          <div className="hidden lg:block w-[380px] shrink-0 space-y-5">
            <OrderPanel product={product} />
            {producer && <ProducerCard producer={producer} />}
            <RelatedProducts currentProduct={product} />
          </div>
        </div>
      </div>
    </div>
  );
}
