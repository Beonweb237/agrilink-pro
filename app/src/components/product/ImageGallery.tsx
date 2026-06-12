import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ImageGalleryProps {
  images: string[];
  productName: string;
}

export default function ImageGallery({ images, productName }: ImageGalleryProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const directionRef = useRef(0);

  const thumbnails = images.length >= 4
    ? images
    : Array.from({ length: 4 }, (_, i) => images[i % images.length]);

  const goTo = (idx: number) => {
    directionRef.current = idx > activeIdx ? 1 : -1;
    setActiveIdx(idx);
  };

  const next = useCallback(() => {
    directionRef.current = 1;
    setActiveIdx((prev) => (prev + 1) % thumbnails.length);
  }, [thumbnails.length]);

  const prev = useCallback(() => {
    directionRef.current = -1;
    setActiveIdx((p) => (p - 1 + thumbnails.length) % thumbnails.length);
  }, [thumbnails.length]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [lightboxOpen, next, prev]);

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 100 : -100, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -100 : 100, opacity: 0 }),
  };

  return (
    <div className="space-y-3">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="relative aspect-[4/3] rounded-radius-xl overflow-hidden bg-gray-50 group cursor-pointer"
        onClick={() => setLightboxOpen(true)}
      >
        <AnimatePresence custom={directionRef.current} mode="wait">
          <motion.img
            key={activeIdx}
            src={thumbnails[activeIdx]}
            alt={`${productName} - ${activeIdx + 1}`}
            custom={directionRef.current}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3 }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </AnimatePresence>

        <div className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-sm rounded-radius-md opacity-0 group-hover:opacity-100 transition-opacity">
          <ZoomIn className="w-5 h-5 text-gray-700" />
        </div>
      </motion.div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {thumbnails.slice(0, 5).map((img, idx) => (
          <button
            key={idx}
            onClick={() => goTo(idx)}
            className={cn(
              'relative w-16 h-16 sm:w-20 sm:h-20 rounded-radius-md overflow-hidden shrink-0 transition-all duration-200',
              activeIdx === idx
                ? 'ring-2 ring-leaf ring-offset-2'
                : 'opacity-60 hover:opacity-100'
            )}
          >
            <img
              src={img}
              alt={`${productName} thumbnail ${idx + 1}`}
              className="w-full h-full object-cover"
            />
          </button>
        ))}
      </div>

      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
            onClick={() => setLightboxOpen(false)}
          >
            <button
              onClick={() => setLightboxOpen(false)}
              className="absolute top-4 right-4 p-2 text-white/80 hover:text-white z-10"
            >
              <X className="w-8 h-8" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-2 text-white/80 hover:text-white z-10"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-2 text-white/80 hover:text-white z-10"
            >
              <ChevronRight className="w-8 h-8" />
            </button>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
              className="max-w-[90vw] max-h-[85vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={thumbnails[activeIdx]}
                alt={productName}
                className="max-w-full max-h-[85vh] object-contain rounded-lg"
              />
            </motion.div>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {thumbnails.slice(0, 5).map((_, idx) => (
                <button
                  key={idx}
                  onClick={(e) => {
                    e.stopPropagation();
                    goTo(idx);
                  }}
                  className={cn(
                    'w-2.5 h-2.5 rounded-full transition-colors',
                    activeIdx === idx ? 'bg-white' : 'bg-white/40'
                  )}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
