'use client'

export function VideoBackground() {
  return (
    <div
      className="absolute inset-0 w-full h-full min-w-full min-h-full overflow-hidden pointer-events-none"
      style={{ zIndex: -2 }}
    >
      <video
        id="video-background"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full min-w-full min-h-full object-cover border-0 p-0 m-0 scale-[1.35]"
        autoPlay
        loop
        muted
        playsInline
        title="Schanze Loop Background"
        style={{
          display: 'block',
          objectFit: 'cover',
          border: 'none',
          willChange: 'transform',
          backfaceVisibility: 'hidden',
          filter: 'sepia(0.25) saturate(1.15) brightness(0.8) contrast(0.95) hue-rotate(-3deg)',
        }}
      >
        <source src="/new uploads/Schanze hq loop.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Warm Ambient Cozy Overlay Layers */}
      {/* Layer 1: Warm amber-orange color overlay (reduced opacity to maintain details in midtones) */}
      <div 
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{
          background: 'linear-gradient(to bottom, rgba(217, 119, 6, 0.06), rgba(180, 83, 9, 0.1))',
          mixBlendMode: 'color-burn',
        }}
      />
      
      {/* Layer 2: Fireplace/candlelight style radial glow (softened vignette from 0.7 to 0.35 so background is clearly visible) */}
      <div 
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 50% 100%, rgba(251, 146, 60, 0.22) 0%, rgba(245, 158, 11, 0.05) 50%, rgba(0, 0, 0, 0.35) 100%)',
          mixBlendMode: 'overlay',
        }}
      />

      {/* Layer 3: Ultra-soft gold ambient tint */}
      <div 
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{
          background: 'rgba(251, 191, 36, 0.02)',
          mixBlendMode: 'multiply',
        }}
      />
    </div>
  )
}
