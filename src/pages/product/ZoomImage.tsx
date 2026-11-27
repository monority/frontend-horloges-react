import { useState, useRef, useCallback } from 'react';

interface ZoomImageProps {
  src: string;
  alt: string;
  onError: (e: React.SyntheticEvent<HTMLImageElement>) => void;
}

/** Product image with hover zoom (mouse-tracking transform origin). */
export const ZoomImage = ({ src, alt, onError }: ZoomImageProps) => {
  const [zoomed, setZoomed] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  // Write the transform origin straight to the DOM — no per-mousemove re-render
  const handleMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const img = imgRef.current;
    if (!img) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    img.style.transformOrigin = `${x}% ${y}%`;
  }, []);

  const handleEnter = useCallback(() => {
    setZoomed(true);
    const img = imgRef.current;
    if (img) img.style.transform = 'scale(2)';
  }, []);

  const handleLeave = useCallback(() => {
    setZoomed(false);
    const img = imgRef.current;
    if (img) img.style.transform = '';
  }, []);

  return (
    <div
      className="aspect-square bg-[#111] overflow-hidden cursor-zoom-in relative"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onMouseMove={handleMove}
      role="img"
      aria-label={`${alt} — hover to zoom`}
    >
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        fetchPriority="high"
        className="w-full h-full object-cover transition-transform duration-100"
        loading="eager"
        onError={onError}
      />
      {!zoomed && (
        <div className="absolute bottom-3 right-3 flex items-center gap-1.5 text-white/50 text-[10px] tracking-widest uppercase pointer-events-none">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/><path d="M11 8v6M8 11h6"/></svg>
          Zoom
        </div>
      )}
    </div>
  );
};
