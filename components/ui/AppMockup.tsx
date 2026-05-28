interface AppMockupProps {
  color1: string
  color2: string
}

export default function AppMockup({ color1, color2 }: AppMockupProps) {
  return (
    <div
      style={{
        width: '100%',
        aspectRatio: '16/9',
        background: '#0d0d1a',
        borderRadius: 8,
        overflow: 'hidden',
        position: 'relative',
        flexShrink: 0,
      }}
    >
      {/* Titlebar */}
      <div
        style={{
          height: 18,
          background: 'rgba(255,255,255,0.04)',
          display: 'flex',
          alignItems: 'center',
          padding: '0 8px',
          gap: 4,
          borderBottom: '1px solid rgba(255,255,255,0.04)',
        }}
      >
        {['#ef4444', '#f59e0b', '#22c55e'].map((c) => (
          <div
            key={c}
            style={{ width: 6, height: 6, borderRadius: '50%', background: c }}
          />
        ))}
      </div>

      {/* Body */}
      <div style={{ display: 'flex', height: 'calc(100% - 18px)' }}>
        {/* Sidebar */}
        <div
          style={{
            width: '22%',
            background: 'rgba(0,0,0,0.22)',
            padding: '7px 5px',
            display: 'flex',
            flexDirection: 'column',
            gap: 4,
          }}
        >
          {[60, 44, 68, 50, 55].map((w, i) => (
            <div
              key={i}
              style={{
                height: 4,
                width: `${w}%`,
                background: 'rgba(255,255,255,0.1)',
                borderRadius: 2,
              }}
            />
          ))}
        </div>

        {/* Main area */}
        <div style={{ flex: 1, padding: '7px 8px', display: 'flex', flexDirection: 'column', gap: 6 }}>
          {/* Stat cards row */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 5 }}>
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                style={{
                  borderRadius: 5,
                  background: `linear-gradient(135deg, ${color1}cc, ${color2}cc)`,
                  padding: 6,
                }}
              >
                <div style={{ height: 4, width: '58%', background: 'rgba(255,255,255,0.35)', borderRadius: 2, marginBottom: 4 }} />
                <div style={{ height: 12, background: 'rgba(255,255,255,0.18)', borderRadius: 3 }} />
              </div>
            ))}
          </div>

          {/* Table-ish area */}
          <div
            style={{
              flex: 1,
              background: 'rgba(255,255,255,0.04)',
              borderRadius: 5,
              padding: '6px 8px',
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
            }}
          >
            {[80, 65, 72, 58, 70].map((w, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{ width: 8, height: 8, borderRadius: 2, background: `${color1}88`, flexShrink: 0 }} />
                <div style={{ height: 4, width: `${w}%`, background: 'rgba(255,255,255,0.09)', borderRadius: 2 }} />
              </div>
            ))}
          </div>

          {/* Bottom chart bar */}
          <div style={{ height: '22%', background: 'rgba(255,255,255,0.03)', borderRadius: 5, display: 'flex', alignItems: 'flex-end', padding: '4px 8px', gap: 4 }}>
            {[40, 65, 50, 80, 55, 70, 45, 90, 60].map((h, i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  height: `${h}%`,
                  background: `linear-gradient(to top, ${color1}55, ${color2}33)`,
                  borderRadius: '2px 2px 0 0',
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
