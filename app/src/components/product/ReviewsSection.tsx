import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronDown, ThumbsUp, ThumbsDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Review {
  id: string;
  author: string;
  company: string;
  avatar: string;
  rating: number;
  comment: string;
  date: string;
  helpful: number;
}

const DISTRIBUTORS = [
  { name: 'Amadou D.', company: 'Comafrique Distribution' },
  { name: 'Marie T.', company: 'Soforcem SARL' },
  { name: 'Jean-Pierre K.', company: 'MBOA Trade' },
  { name: 'Grace N.', company: 'Cameroun Agro Export' },
  { name: 'Ibrahim M.', company: 'Super U Cameroun' },
  { name: 'Sophie L.', company: 'BioAfrique Export' },
  { name: 'François B.', company: 'ChocoCam Industries' },
  { name: 'Esther F.', company: 'Fresh Market SARL' },
];

const COMMENTS = [
  'Excellent produit, qualité constante et livraison rapide. Je recommande vivement ce producteur.',
  'Très satisfait de ma commande. Le produit correspond parfaitement à la description.',
  'Bonne qualité globale. Les délais de livraison ont été respectés. Je renouvellerai.',
  'Qualité supérieure à ce que j\'attendais. Mon client final est très satisfait.',
  'Communication excellente avec le producteur. Produit frais et bien emballé.',
  'Très bon rapport qualité-prix. La traçabilité est un plus appréciable.',
  'Première commande et certainement pas la dernière. Service professionnel.',
  'Le produit est bon mais les délais de livraison pourraient être améliorés.',
  'Qualité irréprochable. Mes clients adorent ces produits. Volume conforme.',
  'Excellente expérience d\'achat. Le producteur est très réactif et professionnel.',
];

function generateReviews(rating: number, reviewCount: number): Review[] {
  const reviews: Review[] = [];
  const count = Math.min(reviewCount, 12);

  for (let i = 0; i < count; i++) {
    const dist = DISTRIBUTORS[i % DISTRIBUTORS.length];
    const variation = (Math.random() - 0.5) * 1.2;
    const r = Math.max(1, Math.min(5, Math.round((rating + variation) * 2) / 2));

    reviews.push({
      id: `rev-${i}`,
      author: dist.name,
      company: dist.company,
      avatar: `/producer-${(i % 5) + 1}.jpg`,
      rating: r,
      comment: COMMENTS[i % COMMENTS.length],
      date: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000).toLocaleDateString('fr-FR'),
      helpful: Math.floor(Math.random() * 15),
    });
  }

  return reviews.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

function getRatingDistribution(rating: number, count: number) {
  const base5 = Math.round(count * (rating / 5) * 0.65);
  const base4 = Math.round(count * 0.2);
  const base3 = Math.max(0, count - base5 - base4 - Math.round(count * 0.05));
  const base2 = Math.round(count * 0.03);
  const base1 = Math.max(0, count - base5 - base4 - base3 - base2);
  const total = base5 + base4 + base3 + base2 + base1;
  const diff = count - total;
  return { 5: base5 + diff, 4: base4, 3: base3, 2: base2, 1: base1 };
}

interface ReviewsSectionProps {
  rating: number;
  reviewCount: number;
}

export default function ReviewsSection({ rating, reviewCount }: ReviewsSectionProps) {
  const [expanded, setExpanded] = useState(false);

  const reviews = generateReviews(rating, reviewCount);
  const distribution = getRatingDistribution(rating, reviewCount);
  const maxDist = Math.max(...Object.values(distribution));

  const showReviews = expanded ? reviews : reviews.slice(0, 3);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="mt-10"
    >
      <h2 className="font-display font-semibold text-heading-md text-gray-900 mb-6">
        Avis distributeurs ({reviewCount})
      </h2>

      <div className="flex flex-col md:flex-row gap-8">
        <div className="md:w-64 shrink-0">
          <div className="flex items-end gap-3 mb-4">
            <span className="font-display text-display-md font-bold text-gray-900">
              {rating.toFixed(1)}
            </span>
            <div className="pb-1.5">
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      'w-5 h-5',
                      i < Math.floor(rating)
                        ? 'fill-amber text-amber'
                        : i < rating
                          ? 'fill-amber/50 text-amber'
                          : 'text-gray-100'
                    )}
                  />
                ))}
              </div>
              <p className="text-body-sm text-gray-500 mt-1">
                {reviewCount} avis vérifiés
              </p>
            </div>
          </div>

          <div className="space-y-1.5">
            {([5, 4, 3, 2, 1] as const).map((star) => (
              <div key={star} className="flex items-center gap-2">
                <span className="text-body-sm text-gray-500 w-4">{star}</span>
                <Star className="w-3.5 h-3.5 fill-amber text-amber shrink-0" />
                <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(distribution[star] / maxDist) * 100}%` }}
                    transition={{ duration: 0.6, delay: 0.1 * (5 - star) }}
                    className="h-full bg-sage rounded-full"
                  />
                </div>
                <span className="text-body-xs text-gray-500 w-8 text-right">
                  {distribution[star]}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex-1 space-y-4">
          <AnimatePresence>
            {showReviews.map((review, i) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="bg-white rounded-radius-lg p-4 border border-gray-100"
              >
                <div className="flex items-start gap-3">
                  <img
                    src={review.avatar}
                    alt={review.author}
                    className="w-10 h-10 rounded-full object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between flex-wrap gap-1">
                      <div>
                        <span className="text-body-sm font-semibold text-gray-900">
                          {review.author}
                        </span>
                        <span className="text-body-xs text-gray-500 ml-2">
                          {review.company}
                        </span>
                      </div>
                      <span className="text-body-xs text-gray-300">
                        {review.date}
                      </span>
                    </div>

                    <div className="flex items-center gap-0.5 mt-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={cn(
                            'w-3.5 h-3.5',
                            i < Math.floor(review.rating)
                              ? 'fill-amber text-amber'
                              : 'text-gray-100'
                          )}
                        />
                      ))}
                    </div>

                    <p className="text-body-md text-gray-700 mt-2">
                      {review.comment}
                    </p>

                    <div className="flex items-center gap-4 mt-3">
                      <button className="flex items-center gap-1 text-body-xs text-gray-400 hover:text-gray-600 transition-colors">
                        <ThumbsUp className="w-3.5 h-3.5" />
                        Utile ({review.helpful})
                      </button>
                      <button className="flex items-center gap-1 text-body-xs text-gray-400 hover:text-gray-600 transition-colors">
                        <ThumbsDown className="w-3.5 h-3.5" />
                        Non
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {reviews.length > 3 && !expanded && (
            <button
              onClick={() => setExpanded(true)}
              className="w-full py-3 text-body-sm font-medium text-leaf hover:bg-mint rounded-radius-md transition-colors flex items-center justify-center gap-1"
            >
              Voir les {reviews.length} avis
              <ChevronDown className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
