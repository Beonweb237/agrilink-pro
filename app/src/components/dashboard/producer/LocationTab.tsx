import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Navigation,
  Plus,
} from 'lucide-react';

// Lazy load leaflet to avoid SSR issues
let L: typeof import('leaflet') | null = null;

interface LocationTabProps {
  lang: 'fr' | 'en';
}

const cameroonRegions = [
  { name: 'Adamaoua', cities: ['Ngaoundéré', 'Meiganga', 'Tibati'] },
  { name: 'Centre', cities: ['Yaoundé', 'Mbalmayo', 'Obala', 'Nkongsamba'] },
  { name: 'Est', cities: ['Bertoua', 'Abong-Mbang', 'Batouri'] },
  { name: 'Extrême-Nord', cities: ['Maroua', 'Garoua', 'Kousséri', 'Mora'] },
  { name: 'Littoral', cities: ['Douala', 'Nkongsamba', 'Edéa', 'Loum'] },
  { name: 'Nord', cities: ['Garoua', 'Guider', 'Poli'] },
  { name: 'Nord-Ouest', cities: ['Bamenda', 'Kumbo', 'Wum'] },
  { name: 'Ouest', cities: ['Bafoussam', 'Foumban', 'Dschang', 'Bafang'] },
  { name: 'Sud', cities: ['Ebolowa', 'Kribi', 'Ambam'] },
  { name: 'Sud-Ouest', cities: ['Buéa', 'Limbe', 'Kumba', 'Mamfe'] },
];

const majorCities = [
  { name: 'Douala', lat: 4.0483, lng: 9.7043 },
  { name: 'Yaoundé', lat: 3.8480, lng: 11.5021 },
  { name: 'Bafoussam', lat: 5.4778, lng: 10.4176 },
  { name: 'Bamenda', lat: 5.9631, lng: 10.1591 },
  { name: 'Garoua', lat: 9.3010, lng: 13.3970 },
  { name: 'Maroua', lat: 10.5910, lng: 14.3159 },
  { name: 'Nkongsamba', lat: 4.9547, lng: 9.9404 },
  { name: 'Kumba', lat: 4.6363, lng: 9.4469 },
];

export default function LocationTab({ lang }: LocationTabProps) {
  const t = (fr: string, en: string) => lang === 'fr' ? fr : en;
  const [region, setRegion] = useState('');
  const [city, setCity] = useState('');
  const [quartier, setQuartier] = useState('');
  const [description, setDescription] = useState('');
  const [lat, setLat] = useState(5.4778);
  const [lng, setLng] = useState(10.4176);
  const [coverageZones, setCoverageZones] = useState<string[]>(['Ouest', 'Littoral', 'Centre']);
  const [mapReady, setMapReady] = useState(false);
  const [distances, setDistances] = useState<{ name: string; dist: number }[]>([]);

  // Dynamically import leaflet
  useEffect(() => {
    let mounted = true;
    import('leaflet').then((leaflet) => {
      if (!mounted) return;
      L = leaflet;
      // Fix default marker icon
      delete (leaflet.Icon.Default.prototype as unknown as Record<string, unknown>)._getIconUrl;
      leaflet.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
        iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
      });
      setMapReady(true);
    });
    return () => { mounted = false; };
  }, []);

  // Initialize map
  const mapRef = useCallback((node: HTMLDivElement | null) => {
    if (!node || !L || !mapReady) return;
    const leaflet = L;
    
    const map = leaflet.map(node).setView([lat, lng], 8);
    
    leaflet.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18,
    }).addTo(map);

    // Custom green marker
    const greenIcon = leaflet.divIcon({
      className: 'custom-marker',
      html: `<div style="width:32px;height:32px;background:#2E7D32;border-radius:50%;border:3px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.3);display:flex;align-items:center;justify-content:center;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg></div>`,
      iconSize: [32, 32],
      iconAnchor: [16, 32],
    });

    const marker = leaflet.marker([lat, lng], { icon: greenIcon, draggable: true }).addTo(map);
    
    marker.on('dragend', () => {
      const pos = marker.getLatLng();
      setLat(Number(pos.lat.toFixed(4)));
      setLng(Number(pos.lng.toFixed(4)));
    });

    // Coverage circles
    const zoneColors = ['#2E7D32', '#1565C0', '#F9A825'];
    coverageZones.forEach((zone, i) => {
      const regionData = cameroonRegions.find(r => r.name === zone);
      if (regionData) {
        // Approximate center for each region
        const centers: Record<string, [number, number]> = {
          'Adamaoua': [7.3, 13.6],
          'Centre': [4.2, 11.5],
          'Est': [4.6, 13.7],
          'Extrême-Nord': [10.6, 14.3],
          'Littoral': [4.7, 10.0],
          'Nord': [9.3, 13.4],
          'Nord-Ouest': [6.0, 10.2],
          'Ouest': [5.5, 10.4],
          'Sud': [2.9, 11.2],
          'Sud-Ouest': [4.5, 9.3],
        };
        const center = centers[zone];
        if (center) {
          leaflet.circle(center, {
            color: zoneColors[i % zoneColors.length],
            fillColor: zoneColors[i % zoneColors.length],
            fillOpacity: 0.1,
            radius: 50000 + Math.random() * 50000,
            weight: 2,
          }).addTo(map).bindPopup(zone);
        }
      }
    });

    return () => {
      map.remove();
    };
  }, [mapReady, lat, lng, coverageZones.join(',')]);

  // Calculate distances
  useEffect(() => {
    const R = 6371;
    const d2r = Math.PI / 180;
    const dists = majorCities.map(city => {
      const dLat = (city.lat - lat) * d2r;
      const dLon = (city.lng - lng) * d2r;
      const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat * d2r) * Math.cos(city.lat * d2r) * Math.sin(dLon / 2) ** 2;
      const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
      return { name: city.name, dist: Math.round(R * c) };
    });
    setDistances(dists.sort((a, b) => a.dist - b.dist));
  }, [lat, lng]);

  const selectedRegion = cameroonRegions.find(r => r.name === region);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="font-display font-bold text-heading-xl text-gray-900">{t('Ma localisation', 'My Location')}</h2>
        <p className="text-body-sm text-gray-500 mt-1">{t('Gérez votre adresse et zones de couverture', 'Manage your address and coverage zones')}</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Map */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          className="xl:col-span-2 bg-white rounded-radius-lg border border-gray-100 overflow-hidden"
        >
          <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-leaf" />
              <span className="font-display font-semibold text-heading-md text-gray-900">
                {t('Carte', 'Map')}
              </span>
            </div>
            <p className="text-body-xs text-gray-500">
              {t('Glissez le marqueur pour ajuster', 'Drag the marker to adjust')}
            </p>
          </div>
          <div ref={mapRef} style={{ width: '100%', height: '400px', background: '#f5f5f0' }} />
          {!mapReady && (
            <div className="w-full h-[400px] flex items-center justify-center bg-gray-50">
              <p className="text-gray-400">{t('Chargement de la carte...', 'Loading map...')}</p>
            </div>
          )}
        </motion.div>

        {/* Distance Calculator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          className="bg-white rounded-radius-lg border border-gray-100 p-5"
        >
          <div className="flex items-center gap-2 mb-4">
            <Navigation className="w-5 h-5 text-leaf" />
            <h3 className="font-display font-semibold text-heading-md text-gray-900">
              {t('Distances', 'Distances')}
            </h3>
          </div>
          <p className="text-body-xs text-gray-500 mb-3">
            {t('Distance à vol d\'oiseau depuis votre position', 'Straight-line distance from your position')}
          </p>
          <div className="space-y-2">
            {distances.slice(0, 6).map(d => (
              <div key={d.name} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                <span className="text-body-sm text-gray-700">{d.name}</span>
                <span className="text-mono-md font-medium text-gray-900">{d.dist} km</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Address Form */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
        className="bg-white rounded-radius-lg border border-gray-100 p-6"
      >
        <h3 className="font-display font-semibold text-heading-md text-gray-900 mb-4">
          {t('Adresse', 'Address')}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-body-sm font-semibold text-gray-700 mb-1.5">{t('Région', 'Region')}</label>
            <select
              value={region}
              onChange={e => { setRegion(e.target.value); setCity(''); }}
              className="w-full px-4 py-2.5 bg-cream border border-gray-100 rounded-radius-md text-body-sm focus:outline-none focus:border-leaf focus:ring-2 focus:ring-leaf/10"
            >
              <option value="">{t('Sélectionner...', 'Select...')}</option>
              {cameroonRegions.map(r => <option key={r.name} value={r.name}>{r.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-body-sm font-semibold text-gray-700 mb-1.5">{t('Ville', 'City')}</label>
            <select
              value={city}
              onChange={e => setCity(e.target.value)}
              disabled={!region}
              className="w-full px-4 py-2.5 bg-cream border border-gray-100 rounded-radius-md text-body-sm focus:outline-none focus:border-leaf focus:ring-2 focus:ring-leaf/10 disabled:opacity-50"
            >
              <option value="">{t('Sélectionner...', 'Select...')}</option>
              {selectedRegion?.cities.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-body-sm font-semibold text-gray-700 mb-1.5">{t('Quartier', 'Neighborhood')}</label>
            <input
              type="text"
              value={quartier}
              onChange={e => setQuartier(e.target.value)}
              className="w-full px-4 py-2.5 bg-cream border border-gray-100 rounded-radius-md text-body-sm focus:outline-none focus:border-leaf focus:ring-2 focus:ring-leaf/10"
              placeholder={t('ex: Baleng', 'e.g. Baleng')}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-body-sm font-semibold text-gray-700 mb-1.5">Lat</label>
              <input type="text" value={lat} readOnly className="w-full px-3 py-2.5 bg-gray-50 border border-gray-100 rounded-radius-md text-body-sm text-gray-500" />
            </div>
            <div>
              <label className="block text-body-sm font-semibold text-gray-700 mb-1.5">Lng</label>
              <input type="text" value={lng} readOnly className="w-full px-3 py-2.5 bg-gray-50 border border-gray-100 rounded-radius-md text-body-sm text-gray-500" />
            </div>
          </div>
        </div>
        <div className="mt-4">
          <label className="block text-body-sm font-semibold text-gray-700 mb-1.5">{t('Description', 'Description')}</label>
          <textarea
            value={description}
            onChange={e => setDescription(e.target.value)}
            rows={2}
            className="w-full px-4 py-2.5 bg-cream border border-gray-100 rounded-radius-md text-body-sm focus:outline-none focus:border-leaf focus:ring-2 focus:ring-leaf/10 resize-none"
            placeholder={t('Près de la route principale, 2ème entrée après le marché', 'Near the main road, 2nd entrance after the market')}
          />
        </div>
      </motion.div>

      {/* Coverage Zones */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
        className="bg-white rounded-radius-lg border border-gray-100 p-6"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display font-semibold text-heading-md text-gray-900">
            {t('Zones de couverture', 'Coverage Zones')}
          </h3>
          <button className="inline-flex items-center gap-2 px-4 py-2 bg-leaf text-white rounded-radius-md text-body-sm font-medium hover:bg-forest transition-all">
            <Plus className="w-4 h-4" />
            {t('Ajouter une zone', 'Add zone')}
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {cameroonRegions.map(r => {
            const isActive = coverageZones.includes(r.name);
            return (
              <button
                key={r.name}
                onClick={() => setCoverageZones(prev => isActive ? prev.filter(z => z !== r.name) : [...prev, r.name])}
                className={`px-4 py-2 rounded-radius-full text-body-sm font-medium transition-all ${
                  isActive
                    ? 'bg-mint text-leaf border border-leaf'
                    : 'bg-gray-50 text-gray-500 border border-gray-100 hover:border-leaf'
                }`}
              >
                {r.name}
              </button>
            );
          })}
        </div>
        {coverageZones.length > 0 && (
          <div className="mt-4 p-4 bg-mint/30 rounded-radius-md">
            <p className="text-body-sm text-leaf font-medium">
              {coverageZones.length} {t('région(s) sélectionnée(s)', 'region(s) selected')}: {coverageZones.join(', ')}
            </p>
          </div>
        )}
      </motion.div>
    </div>
  );
}
