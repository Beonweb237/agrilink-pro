import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  RotateCcw,
  Star,
  MapPin,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { cn } from '@/lib/utils';

export interface Filters {
  categories: string[];
  priceMin: number;
  priceMax: number;
  location: string;
  certifications: string[];
  minRating: number;
  inStockOnly: boolean;
  producerType: string[];
}

const CATEGORIES = [
  'Céréales & Légumineuses',
  'Tubercules & Racines',
  'Plantain & Banane',
  'Cultures de rente',
  'Oléagineux & Épices',
  'Maraîchage & Légumes',
  'Fruits tropicaux',
  'Élevage & Produits animaux',
  'Pêche & Aquaculture',
  'Transformation alimentaire',
  'Cosmétiques naturels',
];

const CERTIFICATIONS = ['MINADER', 'Bio/ECOCERT', 'ISO 22000', 'UTZ', 'Fair Trade'];

const PRODUCER_TYPES = ['Coopérative', 'PME', 'Groupement', 'Grande exploitation', 'Artisanale'];

const LOCATIONS = [
  'Adamaoua',
  'Centre',
  'Est',
  'Extrême-Nord',
  'Littoral',
  'Nord',
  'Nord-Ouest',
  'Ouest',
  'Sud',
  'Sud-Ouest',
];

const PRICE_PRESETS = [
  { label: '0–100k', min: 0, max: 100000 },
  { label: '100k–500k', min: 100000, max: 500000 },
  { label: '500k–1M', min: 500000, max: 1000000 },
  { label: '1M+', min: 1000000, max: 10000000 },
];

interface FilterSidebarProps {
  filters: Filters;
  onChange: (filters: Filters) => void;
  mobileOpen: boolean;
  onMobileClose: () => void;
  resultCount: number;
}

function AccordionSection({
  title,
  children,
  defaultOpen = false,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-gray-100">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-3 text-body-sm font-semibold text-gray-700 hover:text-gray-900 transition-colors"
      >
        {title}
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
            className="overflow-hidden"
          >
            <div className="pb-4">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FilterSidebar({
  filters,
  onChange,
  mobileOpen,
  onMobileClose,
  resultCount,
}: FilterSidebarProps) {
  const update = (partial: Partial<Filters>) => {
    onChange({ ...filters, ...partial });
  };

  const toggleArray = (arr: string[], val: string) => {
    return arr.includes(val) ? arr.filter((v) => v !== val) : [...arr, val];
  };

  const activeCount =
    filters.categories.length +
    (filters.priceMin > 0 || filters.priceMax < 10000000 ? 1 : 0) +
    (filters.location ? 1 : 0) +
    filters.certifications.length +
    (filters.minRating > 0 ? 1 : 0) +
    (filters.inStockOnly ? 1 : 0) +
    filters.producerType.length;

  const sidebarContent = (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between pb-4 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-gray-500" />
          <span className="font-display font-semibold text-heading-md text-gray-900">
            Filtres
          </span>
          {activeCount > 0 && (
            <span className="px-2 py-0.5 text-label font-semibold bg-leaf text-white rounded-radius-full">
              {activeCount}
            </span>
          )}
        </div>
        <button
          onClick={() =>
            onChange({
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
          className="flex items-center gap-1 text-body-sm font-medium text-leaf hover:text-forest transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Réinitialiser
        </button>
      </div>

      <div className="flex-1 overflow-y-auto py-2 space-y-1">
        <AccordionSection title="Catégorie" defaultOpen>
          <div className="space-y-2">
            {CATEGORIES.map((cat) => (
              <label
                key={cat}
                className="flex items-center gap-2.5 cursor-pointer group"
              >
                <div
                  className={cn(
                    'w-4 h-4 rounded-sm border-2 flex items-center justify-center transition-colors',
                    filters.categories.includes(cat)
                      ? 'bg-leaf border-leaf'
                      : 'border-gray-300 group-hover:border-leaf'
                  )}
                >
                  {filters.categories.includes(cat) && (
                    <svg
                      className="w-3 h-3 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={3}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  )}
                </div>
                <span className="text-body-sm text-gray-700 group-hover:text-gray-900">
                  {cat}
                </span>
                <input
                  type="checkbox"
                  className="sr-only"
                  checked={filters.categories.includes(cat)}
                  onChange={() =>
                    update({ categories: toggleArray(filters.categories, cat) })
                  }
                />
              </label>
            ))}
          </div>
        </AccordionSection>

        <AccordionSection title="Prix (FCFA)">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <input
                type="number"
                value={filters.priceMin}
                onChange={(e) =>
                  update({ priceMin: Number(e.target.value) })
                }
                className="w-full px-3 py-2 text-body-sm bg-cream border border-gray-100 rounded-radius-md focus:border-leaf focus:ring-2 focus:ring-leaf/10 outline-none"
                placeholder="Min"
              />
              <span className="text-gray-300">-</span>
              <input
                type="number"
                value={filters.priceMax}
                onChange={(e) =>
                  update({ priceMax: Number(e.target.value) })
                }
                className="w-full px-3 py-2 text-body-sm bg-cream border border-gray-100 rounded-radius-md focus:border-leaf focus:ring-2 focus:ring-leaf/10 outline-none"
                placeholder="Max"
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {PRICE_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  onClick={() =>
                    update({ priceMin: preset.min, priceMax: preset.max })
                  }
                  className={cn(
                    'px-3 py-1.5 text-label font-semibold rounded-radius-sm transition-colors',
                    filters.priceMin === preset.min &&
                      filters.priceMax === preset.max
                      ? 'bg-leaf text-white'
                      : 'bg-gray-50 text-gray-500 hover:bg-mint hover:text-leaf'
                  )}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>
        </AccordionSection>

        <AccordionSection title="Localisation">
          <div className="space-y-3">
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
              <select
                value={filters.location}
                onChange={(e) => update({ location: e.target.value })}
                className="w-full pl-9 pr-3 py-2 text-body-sm bg-cream border border-gray-100 rounded-radius-md focus:border-leaf focus:ring-2 focus:ring-leaf/10 outline-none appearance-none"
              >
                <option value="">Toutes les régions</option>
                {LOCATIONS.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </AccordionSection>

        <AccordionSection title="Certification">
          <div className="space-y-2">
            {CERTIFICATIONS.map((cert) => (
              <label
                key={cert}
                className="flex items-center gap-2.5 cursor-pointer group"
              >
                <div
                  className={cn(
                    'w-4 h-4 rounded-sm border-2 flex items-center justify-center transition-colors',
                    filters.certifications.includes(cert)
                      ? 'bg-leaf border-leaf'
                      : 'border-gray-300 group-hover:border-leaf'
                  )}
                >
                  {filters.certifications.includes(cert) && (
                    <svg
                      className="w-3 h-3 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={3}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  )}
                </div>
                <span className="text-body-sm text-gray-700 group-hover:text-gray-900">
                  {cert}
                </span>
                <input
                  type="checkbox"
                  className="sr-only"
                  checked={filters.certifications.includes(cert)}
                  onChange={() =>
                    update({
                      certifications: toggleArray(filters.certifications, cert),
                    })
                  }
                />
              </label>
            ))}
          </div>
        </AccordionSection>

        <AccordionSection title="Notation minimale">
          <div className="space-y-1.5">
            {[5, 4, 3, 2, 1].map((rating) => (
              <button
                key={rating}
                onClick={() =>
                  update({
                    minRating: filters.minRating === rating ? 0 : rating,
                  })
                }
                className={cn(
                  'w-full flex items-center gap-2 px-2.5 py-2 rounded-radius-sm transition-colors',
                  filters.minRating === rating
                    ? 'bg-mint'
                    : 'hover:bg-gray-50'
                )}
              >
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={cn(
                        'w-4 h-4',
                        i < rating
                          ? 'fill-amber text-amber'
                          : 'text-gray-100'
                      )}
                    />
                  ))}
                </div>
                <span className="text-body-sm text-gray-500">et plus</span>
              </button>
            ))}
          </div>
        </AccordionSection>

        <AccordionSection title="Disponibilité">
          <label className="flex items-center justify-between cursor-pointer">
            <span className="text-body-sm text-gray-700">
              Uniquement en stock
            </span>
            <div
              className={cn(
                'w-11 h-6 rounded-full transition-colors relative',
                filters.inStockOnly ? 'bg-leaf' : 'bg-gray-100'
              )}
              onClick={() => update({ inStockOnly: !filters.inStockOnly })}
            >
              <motion.div
                animate={{ x: filters.inStockOnly ? 20 : 2 }}
                transition={{ duration: 0.2 }}
                className="absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm"
              />
            </div>
          </label>
        </AccordionSection>

        <AccordionSection title="Type de producteur">
          <div className="space-y-2">
            {PRODUCER_TYPES.map((type) => (
              <label
                key={type}
                className="flex items-center gap-2.5 cursor-pointer group"
              >
                <div
                  className={cn(
                    'w-4 h-4 rounded-sm border-2 flex items-center justify-center transition-colors',
                    filters.producerType.includes(type)
                      ? 'bg-leaf border-leaf'
                      : 'border-gray-300 group-hover:border-leaf'
                  )}
                >
                  {filters.producerType.includes(type) && (
                    <svg
                      className="w-3 h-3 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={3}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  )}
                </div>
                <span className="text-body-sm text-gray-700 group-hover:text-gray-900">
                  {type}
                </span>
                <input
                  type="checkbox"
                  className="sr-only"
                  checked={filters.producerType.includes(type)}
                  onChange={() =>
                    update({
                      producerType: toggleArray(filters.producerType, type),
                    })
                  }
                />
              </label>
            ))}
          </div>
        </AccordionSection>
      </div>

      <div className="pt-4 border-t border-gray-100 space-y-2">
        <button
          onClick={onMobileClose}
          className="w-full py-3 text-body-md font-semibold text-white bg-leaf hover:bg-forest rounded-radius-md transition-all duration-200 hover:shadow-[0_4px_16px_rgba(27,94,32,0.25)] active:scale-[0.98]"
        >
          Appliquer les filtres ({resultCount} résultats)
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block w-[280px] shrink-0 sticky top-[160px] h-[calc(100vh-160px)] overflow-y-auto pr-4">
        {sidebarContent}
      </aside>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
              onClick={onMobileClose}
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{
                duration: 0.4,
                ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
              }}
              className="fixed inset-x-0 bottom-0 z-50 bg-white rounded-t-radius-xl p-6 lg:hidden"
              style={{ maxHeight: '85vh' }}
            >
              <button
                onClick={onMobileClose}
                className="absolute top-4 right-4 p-1 text-gray-500"
              >
                <X className="w-5 h-5" />
              </button>
              {sidebarContent}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
