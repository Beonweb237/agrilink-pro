import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  SlidersHorizontal,
  MapPin,
  Grid3X3,
  List,
  ChevronDown,
  X,
} from 'lucide-react';
import { products } from '@/data/mockData';
import type { Product } from '@/data/mockData';
import { cn } from '@/lib/utils';
import ProductCard from '@/components/marketplace/ProductCard';
import FilterSidebar, { type Filters } from '@/components/marketplace/FilterSidebar';
import FeaturedCarousel from '@/components/marketplace/FeaturedCarousel';
import LeafletMap from '@/components/marketplace/LeafletMap';

const CATEGORY_CHIPS = [
  'Tous',
  'Café',
  'Cacao',
  'Fruits',
  'Légumes',
  'Élevage',
  'Pêche',
  'Transformation',
  'Cosmétiques',
];

type SortOption = 'relevance' | 'price-asc' | 'price-desc' | 'rating' | 'newest';

const SORT_LABELS: Record<SortOption, string> = {
  relevance: 'Pertinence',
  'price-asc': 'Prix croissant',
  'price-desc': 'Prix décroissant',
  rating: 'Plus notés',
  newest: 'Plus récents',
};

const CATEGORY_MAP: Record<string, string[]> = {
  'Café': ['Café'],
  'Cacao': ['Cacao'],
  'Fruits': ['Mangue', 'Ananas', 'Banane', 'Plantain', 'Avocat', 'Papaye', 'Citron', 'Orange', 'Mandarine', 'Pastèque'],
  'Légumes': ['Tomate', 'Oignon', 'Carotte', 'Poivron', 'Piment', 'Laitue', 'Chou', 'Aubergine', 'Concombre', 'Ail', 'Haricot vert', 'Poireau'],
  'Élevage': ['Volaille', 'Miel'],
  'Pêche': ['Poisson'],
  'Transformation': ['Palmier à huile', 'Noix de palme'],
  'Cosmétiques': [],
};

const ITEMS_PER_PAGE = 12;

export default function Marketplace() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeChip, setActiveChip] = useState('Tous');
  const [sortBy, setSortBy] = useState<SortOption>('relevance');
  const [showSort, setShowSort] = useState(false);
  const [gridView, setGridView] = useState(true);
  const [mapOpen, setMapOpen] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [filters, setFilters] = useState<Filters>({
    categories: [],
    priceMin: 0,
    priceMax: 10000000,
    location: '',
    certifications: [],
    minRating: 0,
    inStockOnly: false,
    producerType: [],
  });
  const [currentPage, setCurrentPage] = useState(1);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.producerName.toLowerCase().includes(q) ||
          p.producerLocation.toLowerCase().includes(q) ||
          p.filiere.toLowerCase().includes(q)
      );
    }

    if (activeChip !== 'Tous') {
      const filieres = CATEGORY_MAP[activeChip] || [activeChip];
      result = result.filter((p) => filieres.includes(p.filiere));
    }

    if (filters.categories.length > 0) {
      const selectedFilieres = filters.categories.flatMap(
        (cat) => CATEGORY_MAP[cat] || [cat]
      );
      result = result.filter((p) => selectedFilieres.includes(p.filiere));
    }

    if (filters.priceMin > 0) {
      result = result.filter((p) => p.price >= filters.priceMin);
    }
    if (filters.priceMax < 10000000) {
      result = result.filter((p) => p.price <= filters.priceMax);
    }

    if (filters.location) {
      result = result.filter((p) =>
        p.producerLocation.toLowerCase().includes(filters.location.toLowerCase())
      );
    }

    if (filters.certifications.length > 0) {
      result = result.filter((p) =>
        filters.certifications.some((c) =>
          (p.certifications || []).some((pc) =>
            pc.toLowerCase().includes(c.toLowerCase())
          )
        )
      );
    }

    if (filters.minRating > 0) {
      result = result.filter((p) => p.rating >= filters.minRating);
    }

    if (filters.inStockOnly) {
      result = result.filter((p) => p.stock > 0);
    }

    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
    }

    return result;
  }, [searchQuery, activeChip, filters, sortBy]);

  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredProducts, currentPage]);

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);

  const activeFilterPills = useMemo(() => {
    const pills: { label: string; onRemove: () => void }[] = [];

    filters.categories.forEach((cat) => {
      pills.push({
        label: cat,
        onRemove: () => setFilters((f) => ({ ...f, categories: f.categories.filter((c) => c !== cat) })),
      });
    });

    if (filters.priceMin > 0 || filters.priceMax < 10000000) {
      pills.push({
        label: `${filters.priceMin.toLocaleString('fr-FR')} - ${filters.priceMax.toLocaleString('fr-FR')} FCFA`,
        onRemove: () => setFilters((f) => ({ ...f, priceMin: 0, priceMax: 10000000 })),
      });
    }

    if (filters.location) {
      pills.push({
        label: filters.location,
        onRemove: () => setFilters((f) => ({ ...f, location: '' })),
      });
    }

    filters.certifications.forEach((cert) => {
      pills.push({
        label: cert,
        onRemove: () => setFilters((f) => ({ ...f, certifications: f.certifications.filter((c) => c !== cert) })),
      });
    });

    if (filters.minRating > 0) {
      pills.push({
        label: `${filters.minRating}★+`,
        onRemove: () => setFilters((f) => ({ ...f, minRating: 0 })),
      });
    }

    if (filters.inStockOnly) {
      pills.push({
        label: 'En stock',
        onRemove: () => setFilters((f) => ({ ...f, inStockOnly: false })),
      });
    }

    return pills;
  }, [filters]);

  return (
    <div className="min-h-[100dvh] pt-[72px] bg-cream">
      <div className="sticky top-[72px] z-20 bg-white border-b border-gray-100">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col lg:flex-row lg:items-center gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Rechercher un produit, un producteur, une ville..."
                className="w-full pl-10 pr-4 py-2.5 text-body-md bg-cream border border-gray-100 rounded-radius-lg focus:border-leaf focus:ring-2 focus:ring-leaf/10 outline-none transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 hover:text-gray-500"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex-1 overflow-x-auto scrollbar-hide">
              <div className="flex gap-2 pb-1">
                {CATEGORY_CHIPS.map((chip) => (
                  <button
                    key={chip}
                    onClick={() => {
                      setActiveChip(chip);
                      setCurrentPage(1);
                    }}
                    className={cn(
                      'px-4 py-2 text-body-sm font-medium rounded-radius-full whitespace-nowrap transition-all duration-200',
                      activeChip === chip
                        ? 'bg-leaf text-white scale-105'
                        : 'bg-gray-50 text-gray-500 hover:bg-mint hover:text-leaf'
                    )}
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <div className="relative">
                <button
                  onClick={() => setShowSort(!showSort)}
                  className="flex items-center gap-1.5 px-3 py-2 text-body-sm font-medium text-gray-700 bg-gray-50 hover:bg-mint hover:text-leaf rounded-radius-md transition-colors"
                >
                  {SORT_LABELS[sortBy]}
                  <ChevronDown className={cn('w-4 h-4 transition-transform', showSort && 'rotate-180')} />
                </button>
                <AnimatePresence>
                  {showSort && (
                    <>
                      <div className="fixed inset-0 z-10" onClick={() => setShowSort(false)} />
                      <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.15 }}
                        className="absolute right-0 top-full mt-1 bg-white rounded-radius-lg shadow-[0_8px_32px_rgba(0,0,0,0.12)] py-1 min-w-[180px] z-20"
                      >
                        {(Object.keys(SORT_LABELS) as SortOption[]).map((option) => (
                          <button
                            key={option}
                            onClick={() => {
                              setSortBy(option);
                              setShowSort(false);
                            }}
                            className={cn(
                              'w-full text-left px-4 py-2 text-body-sm transition-colors',
                              sortBy === option ? 'bg-mint text-leaf font-medium' : 'text-gray-700 hover:bg-mint/50'
                            )}
                          >
                            {SORT_LABELS[option]}
                          </button>
                        ))}
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>

              <div className="hidden sm:flex items-center bg-gray-50 rounded-radius-md">
                <button
                  onClick={() => setGridView(true)}
                  className={cn('p-2 rounded-radius-md transition-colors', gridView ? 'bg-white shadow-sm text-leaf' : 'text-gray-500')}
                >
                  <Grid3X3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setGridView(false)}
                  className={cn('p-2 rounded-radius-md transition-colors', !gridView ? 'bg-white shadow-sm text-leaf' : 'text-gray-500')}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>

              <button
                onClick={() => setMapOpen(true)}
                className="flex items-center gap-1.5 px-3 py-2 text-body-sm font-medium text-leaf hover:bg-mint rounded-radius-md transition-colors"
              >
                <MapPin className="w-4 h-4" />
                <span className="hidden sm:inline">Carte</span>
              </button>

              <button
                onClick={() => setMobileFiltersOpen(true)}
                className="lg:hidden flex items-center gap-1.5 px-3 py-2 text-body-sm font-medium text-gray-700 bg-gray-50 hover:bg-mint hover:text-leaf rounded-radius-md transition-colors"
              >
                <SlidersHorizontal className="w-4 h-4" />
                Filtres
              </button>
            </div>
          </div>

          {activeFilterPills.length > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="flex items-center gap-2 mt-3 pt-3 border-t border-gray-50 flex-wrap"
            >
              <span className="text-body-sm text-gray-500">
                {activeFilterPills.length} filtre{activeFilterPills.length > 1 ? 's' : ''} actif{activeFilterPills.length > 1 ? 's' : ''}
              </span>
              {activeFilterPills.map((pill, i) => (
                <motion.span
                  key={`${pill.label}-${i}`}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="inline-flex items-center gap-1 px-3 py-1 text-body-xs font-medium bg-mint text-leaf rounded-radius-full"
                >
                  {pill.label}
                  <button onClick={pill.onRemove} className="hover:text-forest transition-colors">
                    <X className="w-3 h-3" />
                  </button>
                </motion.span>
              ))}
              <button
                onClick={() =>
                  setFilters({
                    categories: [],
                    priceMin: 0,
                    priceMax: 10000000,
                    location: '',
                    certifications: [],
                    minRating: 0,
                    inStockOnly: false,
                    producerType: [],
                  })
                }
                className="text-body-xs font-medium text-leaf hover:text-forest transition-colors"
              >
                Tout effacer
              </button>
            </motion.div>
          )}
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex gap-6">
          <FilterSidebar
            filters={filters}
            onChange={(f) => {
              setFilters(f);
              setCurrentPage(1);
            }}
            mobileOpen={mobileFiltersOpen}
            onMobileClose={() => setMobileFiltersOpen(false)}
            resultCount={filteredProducts.length}
          />

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-4">
              <p className="text-body-sm text-gray-500">
                {filteredProducts.length} produit{filteredProducts.length > 1 ? 's' : ''} trouvé{filteredProducts.length > 1 ? 's' : ''}
                {activeChip !== 'Tous' ? ` pour "${activeChip}"` : ''}
              </p>
            </div>

            {activeChip === 'Tous' && !searchQuery && activeFilterPills.length === 0 && (
              <FeaturedCarousel products={products} />
            )}

            {filteredProducts.length > 0 ? (
              <>
                <div className={gridView ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5' : 'flex flex-col gap-3'}>
                  <AnimatePresence mode="wait">
                    {paginatedProducts.map((product, i) =>
                      gridView ? (
                        <ProductCard key={product.id} product={product} index={i} />
                      ) : (
                        <ProductListItem key={product.id} product={product} index={i} />
                      )
                    )}
                  </AnimatePresence>
                </div>

                {totalPages > 1 && (
                  <div className="flex items-center justify-center gap-2 mt-8">
                    <button
                      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                      disabled={currentPage === 1}
                      className="px-3 py-2 text-body-sm font-medium text-gray-700 bg-white border border-gray-100 rounded-radius-md hover:bg-mint disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                    >
                      Précédent
                    </button>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                      <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={cn(
                          'w-9 h-9 flex items-center justify-center text-body-sm font-medium rounded-radius-md transition-colors',
                          currentPage === page ? 'bg-leaf text-white' : 'text-gray-700 bg-white border border-gray-100 hover:bg-mint'
                        )}
                      >
                        {page}
                      </button>
                    ))}
                    <button
                      onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                      disabled={currentPage === totalPages}
                      className="px-3 py-2 text-body-sm font-medium text-gray-700 bg-white border border-gray-100 rounded-radius-md hover:bg-mint disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                    >
                      Suivant
                    </button>
                  </div>
                )}
              </>
            ) : (
              <EmptyState onReset={() => {
                setSearchQuery('');
                setActiveChip('Tous');
                setFilters({
                  categories: [],
                  priceMin: 0,
                  priceMax: 10000000,
                  location: '',
                  certifications: [],
                  minRating: 0,
                  inStockOnly: false,
                  producerType: [],
                });
              }} />
            )}
          </div>
        </div>
      </div>

      <LeafletMap products={filteredProducts} isOpen={mapOpen} onClose={() => setMapOpen(false)} />
    </div>
  );
}

function ProductListItem({ product, index }: { product: Product; index: number }) {
  const [favorited, setFavorited] = useState(false);
  const stockBadge =
    product.stock > 1000
      ? { label: 'En stock', className: 'bg-[#E8F5E9] text-[#2E7D32]' }
      : product.stock > 0
        ? { label: 'Stock limité', className: 'bg-[#FFF8E1] text-[#F9A825]' }
        : { label: 'Rupture', className: 'bg-[#FFEBEE] text-[#D32F2F]' };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
      className="flex gap-4 bg-white rounded-radius-lg shadow-card hover:shadow-card-hover transition-shadow duration-200 p-3"
    >
      <img
        src={product.images[0]}
        alt={product.name}
        loading="lazy"
        className="w-24 h-24 sm:w-32 sm:h-32 object-cover rounded-radius-md shrink-0"
      />
      <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="flex-1 min-w-0">
          <span className="text-label font-semibold uppercase text-leaf">{product.filiere}</span>
          <h3 className="font-display font-semibold text-body-md text-gray-900 truncate">{product.name}</h3>
          <p className="text-body-sm text-gray-500 truncate">{product.producerName} — {product.producerLocation}</p>
          <div className="flex items-center gap-2 mt-1">
            <span className={`inline-flex px-2 py-0.5 text-label font-semibold rounded-radius-sm ${stockBadge.className}`}>{stockBadge.label}</span>
            <span className="text-body-xs text-gray-500">MOQ: {product.moq} {product.unit}</span>
          </div>
        </div>
        <div className="shrink-0 flex sm:flex-col items-end gap-2">
          <span className="font-mono text-mono-md font-medium text-gray-900">{product.price.toLocaleString('fr-FR')} FCFA</span>
          <span className="text-body-xs text-gray-500">/{product.unit}</span>
          <div className="flex items-center gap-1.5">
            <button onClick={() => setFavorited(!favorited)} className="p-1.5 text-gray-300 hover:text-red transition-colors">
              <svg className={`w-5 h-5 ${favorited ? 'fill-red text-red' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </button>
            <a href={`/marketplace/${product.id}`} className="px-4 py-1.5 text-body-sm font-semibold text-white bg-leaf hover:bg-forest rounded-radius-md transition-colors">
              Voir
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col items-center justify-center py-20 text-center"
    >
      <img src="/empty-cart.jpg" alt="Aucun produit" className="w-40 h-40 object-contain mb-6 opacity-60" />
      <h3 className="font-display font-semibold text-heading-md text-gray-900 mb-2">
        Aucun produit ne correspond à vos critères
      </h3>
      <p className="text-body-md text-gray-500 mb-6 max-w-md">
        Essayez d&apos;élargir votre recherche ou modifiez vos filtres pour trouver ce que vous cherchez.
      </p>
      <button
        onClick={onReset}
        className="px-6 py-3 text-body-md font-semibold text-white bg-leaf hover:bg-forest rounded-radius-md transition-all duration-200 hover:shadow-[0_4px_16px_rgba(27,94,32,0.25)]"
      >
        Réinitialiser les filtres
      </button>
    </motion.div>
  );
}
