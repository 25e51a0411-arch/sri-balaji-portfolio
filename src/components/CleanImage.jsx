// Shows an image without the AI sparkle mark in its bottom-right corner (CSS crop only, no distortion).
// AI-generated 16:9 illustrations: the right 6.5% is clipped. Real photos (generated=false) are untouched.
const CROP = 0.065, RATIO = 16 / 9;
export default function CleanImage({ src, alt, generated = false, natural = false, position = "center", className = "", onError }) {
  if (!generated) return <img src={src} alt={alt} loading="lazy" onError={onError} className={natural ? `w-full ${className}` : `absolute inset-0 h-full w-full object-cover ${className}`} style={{ objectPosition: position }} />;
  const img = <img src={src} alt={alt} loading="lazy" onError={onError} className="absolute left-0 top-0 h-full max-w-none" style={{ width: `${100 / (1 - CROP)}%`, objectFit: natural ? "fill" : "cover", objectPosition: position }} />;
  return natural
    ? <div className={`relative w-full overflow-hidden ${className}`} style={{ aspectRatio: (1 - CROP) * RATIO }}>{img}</div>
    : <div className={`absolute inset-0 overflow-hidden ${className}`}>{img}</div>;
}
