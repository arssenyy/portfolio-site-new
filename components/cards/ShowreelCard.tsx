import Phone from '@/components/ui/Phone'

interface ShowreelCardProps {
  compact?: boolean
}

export default function ShowreelCard({ compact = false }: ShowreelCardProps) {
  const h = compact ? 120 : 155

  return (
    <div className="relative w-full h-full overflow-hidden flex items-center justify-center"
      style={{ background: 'var(--showreel)' }}
    >
      {/* Ambient highlight */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 58% 36%, rgba(255,255,255,0.54) 0%, transparent 62%)',
        }}
      />

      {/* Phone stack */}
      <div
        className="relative z-10 flex items-end"
        style={{ gap: compact ? -18 : -24 }}
      >
        <Phone tilt={-9} color1="#4f46e5" color2="#7c3aed" height={h} />
        <Phone tilt={7} color1="#2563eb" color2="#0891b2" height={Math.round(h * 0.76)} />
      </div>

      {/* "Showreel" badge */}
      <div
        className="absolute z-20 flex items-center gap-1.5 rounded-full"
        style={{
          bottom: 12,
          left: 12,
          background: 'rgba(0,0,0,0.82)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          padding: '4px 12px',
        }}
      >
        <div
          className="pulse-dot rounded-full flex-shrink-0"
          style={{ width: 6, height: 6, background: '#22c55e' }}
        />
        <span
          style={{
            color: 'rgba(255,255,255,0.75)',
            fontSize: 10,
            fontFamily: 'monospace',
            letterSpacing: '0.08em',
          }}
        >
          showreel 2024
        </span>
      </div>
    </div>
  )
}
