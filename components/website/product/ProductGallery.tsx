'use client';

// components/website/product/ProductGallery.tsx
// Product ki photos: thumbnails, badi photo, zoom (mouse), swipe (phone), full screen (lightbox).
import React, { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useModal } from '@/hooks/useModal';

interface ProductGalleryProps {
  images: string[];
  title: string;
  badge?: string; // jaise "-44%"
}

// ---------------------------------------------------------------------------
// Ek slide: mouse le jaane par zoom hota hai, click par full screen khulta hai
// ---------------------------------------------------------------------------
interface SlideProps {
  src: string;
  alt: string;
  index: number;
  total: number;
  priority: boolean;
  onOpen: () => void;
}

const Slide: React.FC<SlideProps> = ({ src, alt, index, total, priority, onOpen }) => {
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);

  return (
    <div
      role="group"
      aria-roledescription="slide"
      aria-label={`${index + 1} of ${total}`}
      className="relative aspect-[4/5] w-full shrink-0 snap-center overflow-hidden"
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return; // phone par zoom nahi, wahan swipe hai
        const rect = e.currentTarget.getBoundingClientRect();
        setZoom({
          x: ((e.clientX - rect.left) / rect.width) * 100,
          y: ((e.clientY - rect.top) / rect.height) * 100,
        });
      }}
      onPointerLeave={() => setZoom(null)}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(min-width: 1024px) 45vw, 100vw"
        draggable={false}
        className="select-none object-cover transition-transform duration-200 ease-out"
        style={{
          transform: zoom ? 'scale(2)' : 'scale(1)',
          transformOrigin: zoom ? `${zoom.x}% ${zoom.y}%` : 'center',
        }}
      />
      {/* Poori photo par ek button: click karne par full screen */}
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Open photo ${index + 1} full screen`}
        className="absolute inset-0 z-10 cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-black"
      />
    </div>
  );
};

// ---------------------------------------------------------------------------
// Full screen photo viewer
// ---------------------------------------------------------------------------
interface LightboxProps {
  images: string[];
  title: string;
  startIndex: number;
  onClose: (finalIndex: number) => void;
}

const Lightbox: React.FC<LightboxProps> = ({ images, title, startIndex, onClose }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(startIndex);
  const touchStartX = useRef<number | null>(null);
  const total = images.length;

  useModal(true, () => onClose(index), ref);

  const prev = useCallback(() => setIndex((i) => (i - 1 + total) % total), [total]);
  const next = useCallback(() => setIndex((i) => (i + 1) % total), [total]);

  // Keyboard ke left/right arrows
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [prev, next]);

  const arrow =
    'absolute top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white';

  return (
    <div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label={`${title}, photo ${index + 1} of ${total}`}
      tabIndex={-1}
      className="fixed inset-0 z-[90] flex flex-col bg-black/95"
    >
      <div className="flex items-center justify-between px-4 py-3 text-white sm:px-6">
        <span className="text-sm tabular-nums text-white/80" aria-live="polite">
          {index + 1} / {total}
        </span>
        <button
          type="button"
          onClick={() => onClose(index)}
          aria-label="Close full screen"
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Badi photo, phone par swipe */}
      <div
        className="relative flex-1"
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null || total < 2) return;
          const dx = e.changedTouches[0].clientX - touchStartX.current;
          touchStartX.current = null;
          if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
        }}
      >
        <Image
          key={images[index]}
          src={images[index]}
          alt={`${title}, photo ${index + 1}`}
          fill
          priority
          sizes="100vw"
          className="object-contain"
        />

        {total > 1 && (
          <>
            <button type="button" onClick={prev} aria-label="Previous photo" className={`${arrow} left-3 sm:left-6`}>
              <ChevronLeft className="h-6 w-6" aria-hidden="true" />
            </button>
            <button type="button" onClick={next} aria-label="Next photo" className={`${arrow} right-3 sm:right-6`}>
              <ChevronRight className="h-6 w-6" aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {/* Neeche chhoti photos */}
      {total > 1 && (
        <div className="flex justify-center gap-2 overflow-x-auto px-4 py-4">
          {images.map((src, i) => (
            <button
              key={src + i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show photo ${i + 1}`}
              aria-current={i === index ? 'true' : undefined}
              className={`relative h-16 w-12 shrink-0 cursor-pointer overflow-hidden rounded-md border-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                i === index ? 'border-white' : 'border-transparent opacity-60 hover:opacity-100'
              }`}
            >
              <Image src={src} alt="" fill sizes="48px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

// ---------------------------------------------------------------------------
// Gallery
// ---------------------------------------------------------------------------
export const ProductGallery: React.FC<ProductGalleryProps> = ({ images, title, badge }) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const thumbsRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [lightboxStart, setLightboxStart] = useState<number | null>(null);
  const total = images.length;

  // Photo number i par jao (aakhri ke baad pehli par laut aata hai)
  const goTo = useCallback(
    (index: number, behavior: ScrollBehavior = 'smooth') => {
      const track = trackRef.current;
      if (!track || total === 0) return;
      const i = ((index % total) + total) % total;
      track.scrollTo({ left: i * track.clientWidth, behavior });
    },
    [total]
  );

  // Swipe ya scroll karne par pata chalta hai ki kaun si photo saamne hai
  const handleScroll = () => {
    const track = trackRef.current;
    if (!track || !track.clientWidth) return;
    const i = Math.round(track.scrollLeft / track.clientWidth);
    setActive((prev) => (prev === i ? prev : i));
  };

  // Screen ka size badle (phone ghumaya) to photo wahin tiki rahe
  useEffect(() => {
    const onResize = () => goTo(active, 'auto');
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [active, goTo]);

  // Chuni hui thumbnail dikhti rahe (page ko upar-neeche hilaye bina)
  useEffect(() => {
    const box = thumbsRef.current;
    const el = box?.children[active] as HTMLElement | undefined;
    if (!box || !el) return;
    if (box.scrollWidth > box.clientWidth) {
      box.scrollTo({ left: el.offsetLeft - box.clientWidth / 2 + el.clientWidth / 2, behavior: 'smooth' });
    } else if (box.scrollHeight > box.clientHeight) {
      box.scrollTo({ top: el.offsetTop - box.clientHeight / 2 + el.clientHeight / 2, behavior: 'smooth' });
    }
  }, [active]);

  if (total === 0) {
    return (
      <div className="flex aspect-[4/5] items-center justify-center rounded-2xl bg-[#f4f4f5] text-sm text-[#6b7280]">
        No photo available
      </div>
    );
  }

  return (
    <div
      className="flex flex-col gap-3 lg:flex-row-reverse lg:gap-4"
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') goTo(active - 1);
        if (e.key === 'ArrowRight') goTo(active + 1);
      }}
    >
      {/* Badi photo (swipe karne wali patti) */}
      <div
        className="group relative min-w-0 flex-1 overflow-hidden rounded-2xl bg-[#f4f4f5]"
        role="region"
        aria-roledescription="carousel"
        aria-label={`${title} photos`}
      >
        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {images.map((src, i) => (
            <Slide
              key={src + i}
              src={src}
              alt={i === 0 ? title : `${title}, photo ${i + 1}`}
              index={i}
              total={total}
              priority={i === 0}
              onOpen={() => setLightboxStart(i)}
            />
          ))}
        </div>

        {badge && (
          <span className="pointer-events-none absolute left-3 top-3 z-20 rounded bg-[#b3123a] px-2.5 py-1 text-xs font-semibold text-white">
            {badge}
          </span>
        )}

        {total > 1 && (
          <>
            <span
              className="pointer-events-none absolute bottom-3 right-3 z-20 rounded-full bg-black/60 px-2.5 py-1 text-xs tabular-nums text-white"
              aria-hidden="true"
            >
              {active + 1} / {total}
            </span>

            {/* Arrows: bade screen par hover par dikhte hain, phone par swipe chalta hai */}
            <button
              type="button"
              onClick={() => goTo(active - 1)}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-black shadow-md transition-opacity hover:bg-white focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black md:flex md:opacity-0 md:group-hover:opacity-100"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => goTo(active + 1)}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-black shadow-md transition-opacity hover:bg-white focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black md:flex md:opacity-0 md:group-hover:opacity-100"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {/* Thumbnails: laptop par bayein taraf upar-neeche, phone par photo ke neeche */}
      {total > 1 && (
        <div
          ref={thumbsRef}
          className="relative flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] lg:max-h-[40rem] lg:w-20 lg:shrink-0 lg:flex-col lg:overflow-y-auto lg:overflow-x-hidden lg:pb-0 [&::-webkit-scrollbar]:hidden"
        >
          {images.map((src, i) => (
            <button
              key={src + i}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show photo ${i + 1}`}
              aria-current={i === active ? 'true' : undefined}
              className={`relative aspect-[4/5] w-16 shrink-0 cursor-pointer overflow-hidden rounded-lg border-2 bg-[#f4f4f5] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0d0d0f] lg:w-full ${
                i === active ? 'border-black' : 'border-transparent hover:border-[#d1d5db]'
              }`}
            >
              <Image src={src} alt="" fill sizes="80px" className="object-cover" />
            </button>
          ))}
        </div>
      )}

      {lightboxStart !== null && (
        <Lightbox
          images={images}
          title={title}
          startIndex={lightboxStart}
          onClose={(finalIndex) => {
            setLightboxStart(null);
            goTo(finalIndex, 'auto'); // band hone par badi photo wahi dikhe jo full screen mein thi
          }}
        />
      )}
    </div>
  );
};