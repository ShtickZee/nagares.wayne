import React, { useEffect, useRef, useState } from 'react'
import { ImageOff } from 'lucide-react'

export interface BufferedImageProps {
  src: string
  alt: string
  aspectRatio?: string
  priority?: 'high' | 'default'
  width?: number
  height?: number
  className?: string
  imgClassName?: string
  fallbackLabel?: string
}

/**
 * Reserves exact aspect-ratio space, shows a reduced-motion-safe shimmer tile
 * while buffering, skips flashing for already-cached images, and handles errors.
 */
export const BufferedImage: React.FC<BufferedImageProps> = ({
  src,
  alt,
  aspectRatio = '16 / 10',
  priority = 'default',
  width,
  height,
  className = '',
  imgClassName = '',
  fallbackLabel = 'Preview unavailable',
}) => {
  const imgRef = useRef<HTMLImageElement>(null)
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading')

  useEffect(() => {
    const img = imgRef.current
    if (img && img.complete) {
      setStatus(img.naturalWidth > 0 ? 'loaded' : 'error')
    } else {
      setStatus('loading')
    }
  }, [src])

  const isLoading = status === 'loading'
  const isError = status === 'error'

  return (
    <div
      style={{ aspectRatio }}
      aria-busy={isLoading}
      className={`relative overflow-hidden rounded-xl border border-hairline bg-alabaster ${className}`}
    >
      {isLoading && (
        <div
          aria-hidden="true"
          className="absolute inset-0 skeleton-block skeleton-shimmer"
        />
      )}

      {isError ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 text-center text-ink-subtle">
          <ImageOff className="w-5 h-5 text-ink-subtle/70" aria-hidden="true" />
          <span className="text-xs font-medium">{fallbackLabel}</span>
        </div>
      ) : (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={priority === 'high' ? 'eager' : 'lazy'}
          decoding={priority === 'high' ? 'sync' : 'async'}
          fetchPriority={priority === 'high' ? 'high' : undefined}
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          className={`w-full h-full object-cover transition-opacity duration-300 ${
            isLoading ? 'opacity-0' : 'opacity-100'
          } ${imgClassName}`}
        />
      )}
    </div>
  )
}
