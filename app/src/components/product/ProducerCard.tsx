import { motion } from 'framer-motion';
import {
  CheckCircle,
  MapPin,
  Star,
  Users,
  Package,
  MessageCircle,
  ExternalLink,
} from 'lucide-react';
import type { Producer } from '@/data/mockData';
import { cn } from '@/lib/utils';

interface ProducerCardProps {
  producer: Producer;
}

export default function ProducerCard({ producer }: ProducerCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="bg-white rounded-radius-xl p-5 shadow-[0_4px_24px_rgba(0,0,0,0.08)] mt-5"
    >
      <div className="relative aspect-[16/9] rounded-radius-lg overflow-hidden mb-4">
        <img
          src={producer.avatar}
          alt={producer.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        <div className="absolute bottom-3 left-3 right-3">
          <h3 className="font-display font-semibold text-heading-md text-white">
            {producer.name}
          </h3>
          <div className="flex items-center gap-1 mt-0.5">
            <CheckCircle className="w-4 h-4 text-sage" />
            <span className="text-body-xs text-white/90">
              Producteur vérifié
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <span className="inline-flex px-3 py-1 text-label font-semibold uppercase bg-[#E3F2FD] text-[#1565C0] rounded-radius-sm">
          {producer.filieres.length > 1 ? 'Multi-filières' : producer.filieres[0]}
        </span>

        <div className="flex items-center gap-2">
          <span className="text-body-sm text-gray-500">Reliability Score</span>
          <span
            className={cn(
              'px-2 py-0.5 text-label font-bold rounded-radius-sm',
              producer.reliabilityScore >= 90
                ? 'bg-[#E8F5E9] text-[#2E7D32]'
                : producer.reliabilityScore >= 75
                  ? 'bg-[#FFF8E1] text-[#F9A825]'
                  : 'bg-[#FFEBEE] text-[#D32F2F]'
            )}
          >
            {producer.reliabilityScore}/100
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 py-3 border-y border-gray-100">
          <div className="text-center">
            <Users className="w-4 h-4 text-gray-400 mx-auto mb-0.5" />
            <span className="font-mono text-mono-md font-medium text-gray-900">
              {producer.productCount * 15}
            </span>
            <p className="text-body-xs text-gray-500">membres</p>
          </div>
          <div className="text-center">
            <Package className="w-4 h-4 text-gray-400 mx-auto mb-0.5" />
            <span className="font-mono text-mono-md font-medium text-gray-900">
              {producer.productCount}
            </span>
            <p className="text-body-xs text-gray-500">produits</p>
          </div>
          <div className="text-center">
            <Star className="w-4 h-4 text-gray-400 mx-auto mb-0.5" />
            <span className="font-mono text-mono-md font-medium text-gray-900">
              {producer.rating}
            </span>
            <p className="text-body-xs text-gray-500">{producer.reviewCount} avis</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-body-sm text-gray-500">
          <MapPin className="w-4 h-4 text-gray-300" />
          {producer.location}, {producer.region}
        </div>

        {producer.certifications && producer.certifications.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {producer.certifications.map((cert) => (
              <span
                key={cert}
                className="px-2 py-0.5 text-label font-semibold uppercase bg-[#E8F5E9] text-[#2E7D32] rounded-radius-sm"
              >
                {cert}
              </span>
            ))}
          </div>
        )}

        <p className="text-body-sm text-gray-500 line-clamp-3">
          {producer.description}
        </p>

        <div className="space-y-2 pt-2">
          <button className="w-full flex items-center justify-center gap-2 py-2.5 text-body-sm font-medium text-leaf hover:bg-mint rounded-radius-md transition-colors border border-gray-100 hover:border-leaf/20">
            <ExternalLink className="w-4 h-4" />
            Voir le profil
          </button>
          <button className="w-full flex items-center justify-center gap-2 py-2.5 text-body-sm font-semibold text-white bg-trust hover:bg-trust-dark rounded-radius-md transition-all duration-200">
            <MessageCircle className="w-4 h-4" />
            Contacter
          </button>
        </div>
      </div>
    </motion.div>
  );
}
