import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus,
  Pencil,
  Trash2,
  Package,
  X,
  ChevronDown,
  ChevronUp,
  UploadCloud,
  Star,
  Check,
  AlertTriangle,
} from 'lucide-react';
import { products, filieres } from '@/data/mockData';
import type { Product } from '@/data/mockData';

interface ProductsTabProps {
  lang: 'fr' | 'en';
}

type ProductFormData = {
  name: string;
  filiere: string;
  description: string;
  price: number;
  unit: string;
  moq: number;
  stock: number;
  status: 'active' | 'pending' | 'out_of_stock';
  images: string[];
  certifications: string[];
  grade: string;
  humidity: string;
  impurity: string;
  deliveryZones: string[];
  transportCost: number;
  conservation: string;
};

const emptyForm: ProductFormData = {
  name: '', filiere: '', description: '', price: 0, unit: 'kg', moq: 1, stock: 0,
  status: 'active', images: [], certifications: [], grade: '', humidity: '',
  impurity: '', deliveryZones: [], transportCost: 0, conservation: '',
};

const cameroonRegions = [
  'Adamaoua', 'Centre', 'Est', 'Extrême-Nord', 'Littoral', 'Nord', 'Nord-Ouest', 'Ouest', 'Sud', 'Sud-Ouest',
];

const statusConfig = {
  active: { bg: 'bg-mint', text: 'text-green-status', label: 'Actif', labelEn: 'Active' },
  pending: { bg: 'bg-amber-light', text: 'text-amber', label: 'En attente', labelEn: 'Pending' },
  out_of_stock: { bg: 'bg-red-light', text: 'text-red', label: 'Épuisé', labelEn: 'Out of stock' },
};

function ProductModal({
  open, onClose, onSave, editProduct, lang,
}: {
  open: boolean;
  onClose: () => void;
  onSave: (data: ProductFormData) => void;
  editProduct: Product | null;
  lang: 'fr' | 'en';
}) {
  const t = (fr: string, en: string) => lang === 'fr' ? fr : en;
  const [form, setForm] = useState<ProductFormData>(emptyForm);
  const [expandedSections, setExpandedSections] = useState<number[]>([0]);
  const [imageUrl, setImageUrl] = useState('');

  const sections = [
    t('Identité', 'Identity'),
    t('Tarification', 'Pricing'),
    t('Stock', 'Stock'),
    t('Qualité', 'Quality'),
    t('Photos', 'Photos'),
    t('Logistique', 'Logistics'),
    t('Révision', 'Review'),
  ];

  const toggleSection = (i: number) => {
    setExpandedSections(prev => prev.includes(i) ? prev.filter(x => x !== i) : [...prev, i]);
  };

  const update = <K extends keyof ProductFormData>(key: K, val: ProductFormData[K]) => {
    setForm(prev => ({ ...prev, [key]: val }));
  };

  const addImage = () => {
    if (imageUrl.trim() && form.images.length < 5) {
      update('images', [...form.images, imageUrl.trim()]);
      setImageUrl('');
    }
  };

  const removeImage = (i: number) => update('images', form.images.filter((_, idx) => idx !== i));

  const addCert = (cert: string) => {
    if (!form.certifications.includes(cert)) update('certifications', [...form.certifications, cert]);
  };
  const removeCert = (i: number) => update('certifications', form.certifications.filter((_, idx) => idx !== i));

  const toggleRegion = (r: string) => {
    update('deliveryZones', form.deliveryZones.includes(r)
      ? form.deliveryZones.filter(x => x !== r)
      : [...form.deliveryZones, r]
    );
  };

  if (!open) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="bg-white rounded-radius-xl w-full max-w-2xl max-h-[85vh] overflow-hidden shadow-[0_16px_64px_rgba(0,0,0,0.2)] flex flex-col"
          onClick={e => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
            <h2 className="font-display font-bold text-heading-lg text-gray-900">
              {editProduct ? t('Modifier le produit', 'Edit Product') : t('Ajouter un produit', 'Add Product')}
            </h2>
            <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-50 rounded-radius-md transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
            {/* Section 1: Identity */}
            <div className="border border-gray-100 rounded-radius-md overflow-hidden">
              <button onClick={() => toggleSection(0)} className="w-full flex items-center justify-between px-4 py-3 bg-gray-50 hover:bg-gray-100 transition-colors">
                <span className="text-body-sm font-semibold text-gray-700">1. {sections[0]}</span>
                {expandedSections.includes(0) ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
              </button>
              <AnimatePresence>
                {expandedSections.includes(0) && (
                  <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                    <div className="p-4 space-y-3">
                      <div>
                        <label className="block text-body-sm font-semibold text-gray-700 mb-1.5">{t('Nom du produit', 'Product name')} *</label>
                        <input type="text" value={form.name} onChange={e => update('name', e.target.value)} className="w-full px-4 py-2.5 bg-cream border border-gray-100 rounded-radius-md text-body-sm focus:outline-none focus:border-leaf focus:ring-2 focus:ring-leaf/10" placeholder={t('ex: Café Arabica', 'e.g. Arabica Coffee')} />
                      </div>
                      <div>
                        <label className="block text-body-sm font-semibold text-gray-700 mb-1.5">{t('Catégorie', 'Category')} *</label>
                        <select value={form.filiere} onChange={e => update('filiere', e.target.value)} className="w-full px-4 py-2.5 bg-cream border border-gray-100 rounded-radius-md text-body-sm focus:outline-none focus:border-leaf focus:ring-2 focus:ring-leaf/10">
                          <option value="">{t('Sélectionner...', 'Select...')}</option>
                          {filieres.map(f => <option key={f} value={f}>{f}</option>)}
                        </select>
                      </div>
                      <div>
                        <label className="block text-body-sm font-semibold text-gray-700 mb-1.5">{t('Description', 'Description')}</label>
                        <textarea value={form.description} onChange={e => update('description', e.target.value)} maxLength={1000} rows={3} className="w-full px-4 py-2.5 bg-cream border border-gray-100 rounded-radius-md text-body-sm focus:outline-none focus:border-leaf focus:ring-2 focus:ring-leaf/10 resize-none" placeholder={t('Décrivez votre produit...', 'Describe your product...')} />
                        <p className="text-right text-body-xs text-gray-400 mt-1">{form.description.length}/1000</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Section 2: Pricing */}
            <div className="border border-gray-100 rounded-radius-md overflow-hidden">
              <button onClick={() => toggleSection(1)} className="w-full flex items-center justify-between px-4 py-3 bg-gray-50 hover:bg-gray-100 transition-colors">
                <span className="text-body-sm font-semibold text-gray-700">2. {sections[1]}</span>
                {expandedSections.includes(1) ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
              </button>
              <AnimatePresence>
                {expandedSections.includes(1) && (
                  <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                    <div className="p-4 space-y-3">
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-body-sm font-semibold text-gray-700 mb-1.5">{t('Prix unitaire', 'Unit price')} (FCFA) *</label>
                          <input type="number" value={form.price || ''} onChange={e => update('price', Number(e.target.value))} className="w-full px-4 py-2.5 bg-cream border border-gray-100 rounded-radius-md text-body-sm focus:outline-none focus:border-leaf focus:ring-2 focus:ring-leaf/10" />
                        </div>
                        <div>
                          <label className="block text-body-sm font-semibold text-gray-700 mb-1.5">{t('Unité', 'Unit')}</label>
                          <select value={form.unit} onChange={e => update('unit', e.target.value)} className="w-full px-4 py-2.5 bg-cream border border-gray-100 rounded-radius-md text-body-sm focus:outline-none focus:border-leaf focus:ring-2 focus:ring-leaf/10">
                            {['kg', 'L', 'unité', 'tonne', 'sac', 'carton', 'régime'].map(u => <option key={u} value={u}>{u}</option>)}
                          </select>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-body-sm font-semibold text-gray-700 mb-1.5">{t('MOQ', 'MOQ')}</label>
                          <input type="number" value={form.moq || ''} onChange={e => update('moq', Number(e.target.value))} className="w-full px-4 py-2.5 bg-cream border border-gray-100 rounded-radius-md text-body-sm focus:outline-none focus:border-leaf focus:ring-2 focus:ring-leaf/10" />
                        </div>
                        <div>
                          <label className="block text-body-sm font-semibold text-gray-700 mb-1.5">{t('Stock', 'Stock')} *</label>
                          <input type="number" value={form.stock || ''} onChange={e => update('stock', Number(e.target.value))} className="w-full px-4 py-2.5 bg-cream border border-gray-100 rounded-radius-md text-body-sm focus:outline-none focus:border-leaf focus:ring-2 focus:ring-leaf/10" />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Section 3: Stock/Availability */}
            <div className="border border-gray-100 rounded-radius-md overflow-hidden">
              <button onClick={() => toggleSection(2)} className="w-full flex items-center justify-between px-4 py-3 bg-gray-50 hover:bg-gray-100 transition-colors">
                <span className="text-body-sm font-semibold text-gray-700">3. {sections[2]}</span>
                {expandedSections.includes(2) ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
              </button>
              <AnimatePresence>
                {expandedSections.includes(2) && (
                  <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                    <div className="p-4 space-y-3">
                      <div>
                        <label className="block text-body-sm font-semibold text-gray-700 mb-1.5">{t('Statut de disponibilité', 'Availability status')}</label>
                        <div className="flex gap-2">
                          {(['active', 'pending', 'out_of_stock'] as const).map(s => {
                            const sc = statusConfig[s];
                            return (
                              <button key={s} onClick={() => update('status', s)} className={`px-4 py-2 rounded-radius-md text-body-sm font-medium transition-all ${form.status === s ? sc.bg + ' ' + sc.text + ' ring-2 ring-offset-1 ring-leaf/30' : 'bg-gray-50 text-gray-500 hover:bg-gray-100'}`}>
                                {lang === 'fr' ? sc.label : sc.labelEn}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Section 4: Quality */}
            <div className="border border-gray-100 rounded-radius-md overflow-hidden">
              <button onClick={() => toggleSection(3)} className="w-full flex items-center justify-between px-4 py-3 bg-gray-50 hover:bg-gray-100 transition-colors">
                <span className="text-body-sm font-semibold text-gray-700">4. {sections[3]}</span>
                {expandedSections.includes(3) ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
              </button>
              <AnimatePresence>
                {expandedSections.includes(3) && (
                  <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                    <div className="p-4 space-y-3">
                      <div className="grid grid-cols-3 gap-3">
                        <div>
                          <label className="block text-body-sm font-semibold text-gray-700 mb-1.5">{t('Grade', 'Grade')}</label>
                          <input type="text" value={form.grade} onChange={e => update('grade', e.target.value)} className="w-full px-4 py-2.5 bg-cream border border-gray-100 rounded-radius-md text-body-sm focus:outline-none focus:border-leaf" placeholder="A, B, C" />
                        </div>
                        <div>
                          <label className="block text-body-sm font-semibold text-gray-700 mb-1.5">{t('Humidité %', 'Humidity %')}</label>
                          <input type="text" value={form.humidity} onChange={e => update('humidity', e.target.value)} className="w-full px-4 py-2.5 bg-cream border border-gray-100 rounded-radius-md text-body-sm focus:outline-none focus:border-leaf" placeholder="12%" />
                        </div>
                        <div>
                          <label className="block text-body-sm font-semibold text-gray-700 mb-1.5">{t('Impuretés %', 'Impurity %')}</label>
                          <input type="text" value={form.impurity} onChange={e => update('impurity', e.target.value)} className="w-full px-4 py-2.5 bg-cream border border-gray-100 rounded-radius-md text-body-sm focus:outline-none focus:border-leaf" placeholder="0.5%" />
                        </div>
                      </div>
                      <div>
                        <label className="block text-body-sm font-semibold text-gray-700 mb-1.5">{t('Certifications', 'Certifications')}</label>
                        <div className="flex flex-wrap gap-2">
                          {['Bio', 'Fair Trade', 'UTZ', 'Rainforest Alliance', 'ISO 22000', 'HACCP'].map(cert => (
                            <button key={cert} onClick={() => form.certifications.includes(cert) ? removeCert(form.certifications.indexOf(cert)) : addCert(cert)} className={`px-3 py-1.5 rounded-radius-sm text-body-sm font-medium transition-all ${form.certifications.includes(cert) ? 'bg-mint text-leaf border border-leaf' : 'bg-gray-50 text-gray-500 border border-gray-100 hover:border-leaf'}`}>
                              {form.certifications.includes(cert) && <Check className="w-3 h-3 inline mr-1" />}
                              {cert}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Section 5: Photos */}
            <div className="border border-gray-100 rounded-radius-md overflow-hidden">
              <button onClick={() => toggleSection(4)} className="w-full flex items-center justify-between px-4 py-3 bg-gray-50 hover:bg-gray-100 transition-colors">
                <span className="text-body-sm font-semibold text-gray-700">5. {sections[4]}</span>
                {expandedSections.includes(4) ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
              </button>
              <AnimatePresence>
                {expandedSections.includes(4) && (
                  <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                    <div className="p-4 space-y-3">
                      <div className="border-2 border-dashed border-gray-200 rounded-radius-lg p-6 text-center bg-gray-50">
                        <UploadCloud className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                        <p className="text-body-sm text-gray-500">{t('Entrez une URL d\'image', 'Enter an image URL')}</p>
                      </div>
                      <div className="flex gap-2">
                        <input type="text" value={imageUrl} onChange={e => setImageUrl(e.target.value)} className="flex-1 px-4 py-2 bg-cream border border-gray-100 rounded-radius-md text-body-sm focus:outline-none focus:border-leaf" placeholder="https://images.unsplash.com/..." />
                        <button onClick={addImage} disabled={form.images.length >= 5} className="px-4 py-2 bg-leaf text-white rounded-radius-md text-body-sm font-medium hover:bg-forest disabled:opacity-50 transition-all">{t('Ajouter', 'Add')}</button>
                      </div>
                      {form.images.length > 0 && (
                        <div className="grid grid-cols-5 gap-2">
                          {form.images.map((img, i) => (
                            <div key={i} className="relative aspect-square rounded-radius-md overflow-hidden bg-gray-100">
                              <img src={img} alt="" className="w-full h-full object-cover" />
                              <button onClick={() => removeImage(i)} className="absolute top-1 right-1 p-1 bg-red text-white rounded-full hover:bg-red/80 transition-colors">
                                <X className="w-3 h-3" />
                              </button>
                              {i === 0 && <span className="absolute bottom-1 left-1 px-1.5 py-0.5 bg-leaf text-white text-[10px] font-bold rounded">{t('PRINC.', 'MAIN')}</span>}
                            </div>
                          ))}
                        </div>
                      )}
                      <p className="text-body-xs text-gray-400">{form.images.length}/5 {t('images', 'images')}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Section 6: Logistics */}
            <div className="border border-gray-100 rounded-radius-md overflow-hidden">
              <button onClick={() => toggleSection(5)} className="w-full flex items-center justify-between px-4 py-3 bg-gray-50 hover:bg-gray-100 transition-colors">
                <span className="text-body-sm font-semibold text-gray-700">6. {sections[5]}</span>
                {expandedSections.includes(5) ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
              </button>
              <AnimatePresence>
                {expandedSections.includes(5) && (
                  <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                    <div className="p-4 space-y-3">
                      <div>
                        <label className="block text-body-sm font-semibold text-gray-700 mb-1.5">{t('Zones de livraison', 'Delivery zones')}</label>
                        <div className="grid grid-cols-2 gap-2">
                          {cameroonRegions.map(r => (
                            <button key={r} onClick={() => toggleRegion(r)} className={`flex items-center gap-2 px-3 py-2 rounded-radius-sm text-body-sm transition-all ${form.deliveryZones.includes(r) ? 'bg-mint text-leaf border border-leaf' : 'bg-gray-50 text-gray-500 border border-gray-100'}`}>
                              {form.deliveryZones.includes(r) && <Check className="w-3 h-3" />}
                              {r}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div>
                        <label className="block text-body-sm font-semibold text-gray-700 mb-1.5">{t('Frais de transport estimés (FCFA)', 'Estimated transport cost (FCFA)')}</label>
                        <input type="number" value={form.transportCost || ''} onChange={e => update('transportCost', Number(e.target.value))} className="w-full px-4 py-2.5 bg-cream border border-gray-100 rounded-radius-md text-body-sm focus:outline-none focus:border-leaf" />
                      </div>
                      <div>
                        <label className="block text-body-sm font-semibold text-gray-700 mb-1.5">{t('Conditions de conservation', 'Storage conditions')}</label>
                        <input type="text" value={form.conservation} onChange={e => update('conservation', e.target.value)} className="w-full px-4 py-2.5 bg-cream border border-gray-100 rounded-radius-md text-body-sm focus:outline-none focus:border-leaf" placeholder={t('ex: Température ambiante, sec', 'e.g. Room temperature, dry')} />
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Section 7: Review */}
            <div className="border border-gray-100 rounded-radius-md overflow-hidden">
              <button onClick={() => toggleSection(6)} className="w-full flex items-center justify-between px-4 py-3 bg-gray-50 hover:bg-gray-100 transition-colors">
                <span className="text-body-sm font-semibold text-gray-700">7. {sections[6]}</span>
                {expandedSections.includes(6) ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
              </button>
              <AnimatePresence>
                {expandedSections.includes(6) && (
                  <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                    <div className="p-4 space-y-2">
                      <div className="bg-gray-50 rounded-radius-md p-4 space-y-2">
                        <p><span className="text-gray-500">{t('Nom', 'Name')}:</span> <span className="font-medium">{form.name || '—'}</span></p>
                        <p><span className="text-gray-500">{t('Catégorie', 'Category')}:</span> <span className="font-medium">{form.filiere || '—'}</span></p>
                        <p><span className="text-gray-500">{t('Prix', 'Price')}:</span> <span className="font-medium">{form.price ? `${form.price} FCFA/${form.unit}` : '—'}</span></p>
                        <p><span className="text-gray-500">{t('Stock', 'Stock')}:</span> <span className="font-medium">{form.stock || '—'} {form.unit}</span></p>
                        <p><span className="text-gray-500">{t('Zones', 'Zones')}:</span> <span className="font-medium">{form.deliveryZones.join(', ') || '—'}</span></p>
                        <p><span className="text-gray-500">{t('Certifications', 'Certifications')}:</span> <span className="font-medium">{form.certifications.join(', ') || '—'}</span></p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-gray-100 bg-gray-50">
            <button onClick={onClose} className="px-5 py-2.5 text-body-sm font-medium text-gray-700 hover:bg-gray-100 rounded-radius-md transition-all">
              {t('Annuler', 'Cancel')}
            </button>
            <button
              onClick={() => onSave(form)}
              className="px-5 py-2.5 bg-leaf text-white font-semibold rounded-radius-md hover:bg-forest hover:shadow-[0_4px_16px_rgba(27,94,32,0.25)] transition-all"
            >
              {editProduct ? t('Enregistrer', 'Save') : t('Enregistrer et publier', 'Save & Publish')}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function DeleteModal({ open, onClose, onConfirm, lang }: { open: boolean; onClose: () => void; onConfirm: () => void; lang: 'fr' | 'en' }) {
  const t = (fr: string, en: string) => lang === 'fr' ? fr : en;
  if (!open) return null;
  return (
    <AnimatePresence>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={onClose}>
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="bg-white rounded-radius-xl p-6 max-w-md w-full shadow-[0_16px_64px_rgba(0,0,0,0.2)]" onClick={e => e.stopPropagation()}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-red-light flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-red" />
            </div>
            <h3 className="font-display font-bold text-heading-lg text-gray-900">{t('Supprimer ce produit ?', 'Delete this product?')}</h3>
          </div>
          <p className="text-body-md text-gray-500 mb-6">{t('Cette action est irréversible. Le produit sera retiré du catalogue.', 'This action is irreversible. The product will be removed from the catalog.')}</p>
          <div className="flex justify-end gap-3">
            <button onClick={onClose} className="px-5 py-2.5 text-body-sm font-medium text-gray-700 hover:bg-gray-100 rounded-radius-md transition-all">{t('Annuler', 'Cancel')}</button>
            <button onClick={onConfirm} className="px-5 py-2.5 bg-red text-white font-semibold rounded-radius-md hover:bg-red/90 transition-all">{t('Supprimer', 'Delete')}</button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function ProductsTab({ lang }: ProductsTabProps) {
  const t = (fr: string, en: string) => lang === 'fr' ? fr : en;
  const [modalOpen, setModalOpen] = useState(false);
  const [editProduct, setEditProduct] = useState<Product | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [productList, setProductList] = useState<Product[]>(products.filter(p => p.producerId === 'p1'));

  const handleAdd = () => {
    setEditProduct(null);
    setModalOpen(true);
  };

  const handleEdit = (p: Product) => {
    setEditProduct(p);
    setModalOpen(true);
  };

  const handleSave = (form: ProductFormData) => {
    if (editProduct) {
      setProductList(prev => prev.map(p => p.id === editProduct.id ? { ...p, name: form.name, filiere: form.filiere as typeof p.filiere, price: form.price, unit: form.unit, moq: form.moq, stock: form.stock, description: form.description, images: form.images.length > 0 ? form.images : p.images, certifications: form.certifications } : p));
    } else {
      const newProduct: Product = {
        id: `prod-new-${Date.now()}`,
        name: form.name,
        filiere: form.filiere as typeof filieres[number],
        producerId: 'p1',
        producerName: 'Coopérative Café du Haut-Penja',
        producerAvatar: '/producer-1.jpg',
        producerRating: 4.8,
        producerLocation: 'Penja',
        price: form.price,
        unit: form.unit,
        moq: form.moq,
        stock: form.stock,
        description: form.description,
        images: form.images.length > 0 ? form.images : ['https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=400'],
        certifications: form.certifications,
        rating: 0,
        reviewCount: 0,
        createdAt: new Date().toISOString().split('T')[0],
      };
      setProductList(prev => [newProduct, ...prev]);
    }
    setModalOpen(false);
  };

  const handleDelete = (id: string) => {
    setProductList(prev => prev.filter(p => p.id !== id));
    setDeleteId(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-bold text-heading-xl text-gray-900">{t('Mes produits', 'My Products')}</h2>
          <p className="text-body-sm text-gray-500 mt-1">{productList.length} {t('produits en ligne', 'products online')}</p>
        </div>
        <button
          onClick={handleAdd}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-leaf text-white font-semibold rounded-radius-md hover:bg-forest hover:shadow-[0_4px_16px_rgba(27,94,32,0.25)] hover:scale-[1.02] active:scale-[0.98] transition-all"
        >
          <Plus className="w-4 h-4" />
          {t('Ajouter un produit', 'Add a product')}
        </button>
      </div>

      {/* Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
        className="bg-white rounded-radius-lg border border-gray-100 overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left text-label uppercase text-gray-500 px-4 py-3 w-12">{t('Image', 'Image')}</th>
                <th className="text-left text-label uppercase text-gray-500 px-4 py-3">{t('Produit', 'Product')}</th>
                <th className="text-left text-label uppercase text-gray-500 px-4 py-3">{t('Catégorie', 'Category')}</th>
                <th className="text-left text-label uppercase text-gray-500 px-4 py-3">{t('Prix', 'Price')}</th>
                <th className="text-left text-label uppercase text-gray-500 px-4 py-3">{t('Stock', 'Stock')}</th>
                <th className="text-left text-label uppercase text-gray-500 px-4 py-3">{t('MOQ', 'MOQ')}</th>
                <th className="text-left text-label uppercase text-gray-500 px-4 py-3">{t('Statut', 'Status')}</th>
                <th className="text-left text-label uppercase text-gray-500 px-4 py-3">{t('Note', 'Rating')}</th>
                <th className="text-left text-label uppercase text-gray-500 px-4 py-3 w-24">{t('Actions', 'Actions')}</th>
              </tr>
            </thead>
            <tbody>
              {productList.map((p, i) => {
                const status = p.stock === 0 ? 'out_of_stock' : p.stock < 100 ? 'pending' : 'active';
                const sc = statusConfig[status as keyof typeof statusConfig];
                return (
                  <motion.tr
                    key={p.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.05 }}
                    className="border-b border-gray-100 hover:bg-mint transition-colors"
                  >
                    <td className="px-4 py-3">
                      <img src={p.images[0]} alt={p.name} className="w-10 h-10 rounded-radius-sm object-cover" />
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-body-sm font-medium text-gray-900">{p.name}</p>
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex px-2.5 py-0.5 rounded-radius-sm text-label bg-trust-bg text-trust">{p.filiere}</span>
                    </td>
                    <td className="px-4 py-3 text-mono-md font-medium text-gray-900">{p.price.toLocaleString('fr-FR')} FCFA</td>
                    <td className="px-4 py-3 text-body-sm text-gray-700">{p.stock} {p.unit}</td>
                    <td className="px-4 py-3 text-body-sm text-gray-700">{p.moq} {p.unit}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex px-2.5 py-0.5 rounded-radius-sm text-label font-medium ${sc.bg} ${sc.text}`}>
                        {lang === 'fr' ? sc.label : sc.labelEn}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 text-amber fill-amber" />
                        <span className="text-body-sm text-gray-700">{p.rating}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <button onClick={() => handleEdit(p)} className="p-1.5 text-gray-400 hover:text-leaf hover:bg-mint rounded transition-colors">
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button onClick={() => setDeleteId(p.id)} className="p-1.5 text-gray-400 hover:text-red hover:bg-red-light rounded transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {productList.length === 0 && (
          <div className="text-center py-12">
            <Package className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-body-md text-gray-500">{t('Aucun produit', 'No products yet')}</p>
          </div>
        )}
      </motion.div>

      {/* Modals */}
      <ProductModal open={modalOpen} onClose={() => setModalOpen(false)} onSave={handleSave} editProduct={editProduct} lang={lang} />
      <DeleteModal open={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={() => deleteId && handleDelete(deleteId)} lang={lang} />
    </div>
  );
}
