interface PhoneProps {
  tilt?: number
  color1?: string
  color2?: string
  height?: number
}

export default function Phone({
  tilt = 0,
  color1 = '#4f46e5',
  color2 = '#7c3aed',
  height = 160,
}: PhoneProps) {
  const w = Math.round(height * 0.47)
  const r = Math.round(height * 0.072)

  return (
    <div
      style={{
        transform: `rotate(${tilt}deg)`,
        width: w,
        height,
        background: '#f0eeea',
        borderRadius: r,
        overflow: 'hidden',
        flexShrink: 0,
        position: 'relative',
        boxShadow: '0 16px 48px rgba(0,0,0,0.38), inset 0 0 0 1.5px rgba(0,0,0,0.09)',
      }}
    >
      {/* Screen */}
      <div
        className="absolute inset-0"
        style={{ background: `linear-gradient(155deg, ${color1}, ${color2})` }}
      >
        <div
          style={{
            padding: `${Math.round(height * 0.11)}px ${Math.round(w * 0.09)}px 0`,
            display: 'flex',
            flexDirection: 'column',
            gap: Math.round(height * 0.024),
          }}
        >
          {/* Status text rows */}
          {([[62, 0.032], [42, 0.022], [76, 0.022]] as [number, number][]).map(([wPct, hRatio], i) => (
            <div
              key={i}
              style={{
                height: Math.round(height * hRatio),
                width: `${wPct}%`,
                background: 'rgba(255,255,255,0.28)',
                borderRadius: 2,
              }}
            />
          ))}
          {/* Main card */}
          <div
            style={{
              height: Math.round(height * 0.19),
              background: 'rgba(255,255,255,0.12)',
              borderRadius: Math.round(height * 0.04),
              marginTop: Math.round(height * 0.018),
            }}
          />
          {/* 2-col row */}
          <div style={{ display: 'flex', gap: Math.round(height * 0.015) }}>
            {[1, 2].map((i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  height: Math.round(height * 0.105),
                  background: 'rgba(255,255,255,0.16)',
                  borderRadius: Math.round(height * 0.025),
                }}
              />
            ))}
          </div>
          {/* Single row */}
          <div
            style={{
              height: Math.round(height * 0.09),
              background: 'rgba(255,255,255,0.09)',
              borderRadius: Math.round(height * 0.025),
            }}
          />
          {/* 3-col row */}
          <div style={{ display: 'flex', gap: Math.round(height * 0.012) }}>
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  height: Math.round(height * 0.07),
                  background: 'rgba(255,255,255,0.07)',
                  borderRadius: Math.round(height * 0.02),
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Notch */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: Math.round(w * 0.33),
          height: Math.round(height * 0.048),
          background: '#f0eeea',
          borderRadius: `0 0 ${Math.round(height * 0.03)}px ${Math.round(height * 0.03)}px`,
          zIndex: 2,
        }}
      />
    </div>
  )
}
