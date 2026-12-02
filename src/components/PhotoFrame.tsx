import { useState, type ReactNode } from 'react';

interface PhotoFrameProps {
  src?: string;
  alt: string;
  fallback: ReactNode;
  className?: string;
  imgClassName?: string;
  eager?: boolean;
}

/**
 * Renders a real photo when the file exists in public/photos/, otherwise the
 * designed fallback. Uploaded photos go live with zero code changes.
 */
export default function PhotoFrame({
  src,
  alt,
  fallback,
  className,
  imgClassName,
  eager = false,
}: PhotoFrameProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) return <div className={className}>{fallback}</div>;

  return (
    <div className={`relative overflow-hidden ${className ?? ''}`}>
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover ${imgClassName ?? ''}`}
      />
    </div>
  );
}
