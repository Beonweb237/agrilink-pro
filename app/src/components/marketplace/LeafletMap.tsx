import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, List, Store } from 'lucide-react';
import type { Product } from '@/data/mockData';

const REGION_COORDS: Record<string, [number, number]> = {
  'Ouest': [5.48, 10.43],
  'Littoral': [4.05, 9.77],
  'Centre': [3.85, 11.52],
  'Extrême-Nord': [10.6, 14.33],
  'Nord': [9.3, 13.4],
  'Nord-Ouest': [6.37, 10.52],
  'Sud': [2.79, 11.52],
  'Sud-Ouest': [4.17, 9.24],
  'Est': [4.05, 13.4],
  'Adamaoua': [6.9, 12.5],
};

interface LeafletMapProps {
  products: Product[];
  isOpen: boolean;
  onClose: () => void;
}

export default function LeafletMap({ products, isOpen, onClose }: LeafletMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const [leafletReady, setLeafletReady] = useState(false);

  const producerMap = new Map<string, Product>();
  products.forEach((p) => {
    if (!producerMap.has(p.producerId)) {
      producerMap.set(p.producerId, p);
    }
  });
  const uniqueProducers = Array.from(producerMap.values());

  useEffect(() => {
    if (!isOpen || leafletReady) return;

    let cancelled = false;

    const initMap = async () => {
      const L = await import('leaflet');
      await import('leaflet/dist/leaflet.css');

      if (cancelled || !mapRef.current) return;

      delete (L.Icon.Default.prototype as any)._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
        iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
        shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
      });

      const map = L.map(mapRef.current).setView([5.0, 12.0], 6);
      mapInstanceRef.current = map;

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 18,
      }).addTo(map);

      const greenIcon = L.divIcon({
        className: 'custom-green-marker',
        html: `<div style="
          width: 28px;
          height: 28px;
          background: #2E7D32;
          border: 3px solid white;
          border-radius: 50%;
          box-shadow: 0 2px 8px rgba(0,0,0,0.3);
          display: flex;
          align-items: center;
          justify-content: center;
        ">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20 7h-9"/>
            <path d="M14 17H5"/>
            <circle cx="17" cy="17" r="3"/>
            <circle cx="7" cy="7" r="3"/>
          </svg>
        </div>`,
        iconSize: [28, 28],
        iconAnchor: [14, 14],
        popupAnchor: [0, -14],
      });

      uniqueProducers.forEach((product) => {
        const coords = REGION_COORDS[product.producerLocation] ||
          REGION_COORDS[Object.keys(REGION_COORDS).find(
            (r) => product.producerLocation.toLowerCase().includes(r.toLowerCase())
          ) || 'Centre'];

        if (!coords) return;

        const offsetLat = (Math.random() - 0.5) * 0.3;
        const offsetLng = (Math.random() - 0.5) * 0.3;

        const marker = L.marker([coords[0] + offsetLat, coords[1] + offsetLng], {
          icon: greenIcon,
        }).addTo(map);

        const popupContent = `
          <div style="font-family: Inter, system-ui, sans-serif; min-width: 200px;">
            <div style="font-weight: 600; font-size: 14px; color: #1A1A14; margin-bottom: 4px;">
              ${product.producerName}
            </div>
            <div style="font-size: 12px; color: #75756B; margin-bottom: 6px;">
              ${product.producerLocation}
            </div>
            <div style="font-size: 13px; color: #2E7D32; font-weight: 500;">
              ${product.name} — ${product.price.toLocaleString('fr-FR')} FCFA/${product.unit}
            </div>
            <div style="font-size: 12px; color: #75756B; margin-top: 4px;">
              Stock: ${product.stock >= 1000 ? (product.stock / 1000).toFixed(0) + ' tonnes' : product.stock + ' ' + product.unit}
            </div>
          </div>
        `;

        marker.bindPopup(popupContent, {
          closeButton: false,
          className: 'producer-popup',
        });
      });

      setLeafletReady(true);
    };

    initMap();

    return () => {
      cancelled = true;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen && mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
      setLeafletReady(false);
    }
  }, [isOpen]);

  const mapContent = (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-30 bg-white"
        >
          <div className="absolute top-0 left-0 right-0 z-40 flex items-center justify-between px-4 py-3 bg-white/90 backdrop-blur-sm shadow-card">
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-leaf" />
              <h2 className="font-display font-semibold text-heading-md text-gray-900">
                Carte des producteurs
              </h2>
              <span className="text-body-sm text-gray-500">
                ({uniqueProducers.length} producteurs)
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={onClose}
                className="flex items-center gap-1.5 px-3 py-2 text-body-sm font-medium text-gray-700 hover:bg-gray-50 rounded-radius-md transition-colors"
              >
                <List className="w-4 h-4" />
                Liste
              </button>
              <button
                onClick={onClose}
                className="p-2 text-gray-500 hover:bg-gray-50 rounded-radius-md transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div ref={mapRef} className="w-full h-full" />

          <div className="absolute bottom-6 left-4 z-40 bg-white/95 backdrop-blur-sm rounded-radius-lg shadow-card p-3 space-y-2">
            <div className="flex items-center gap-2">
              <Store className="w-4 h-4 text-leaf" />
              <span className="text-body-sm font-medium text-gray-700">{uniqueProducers.length} producteurs</span>
            </div>
            <div className="text-body-xs text-gray-500">
              Cliquez sur un marqueur pour voir les détails
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return createPortal(mapContent, document.body);
}
