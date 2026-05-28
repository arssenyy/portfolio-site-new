'use client'

import { AnimatePresence, motion } from 'framer-motion'
import BigText from '@/components/ui/BigText'
import AppMockup from '@/components/ui/AppMockup'
import { projects } from '@/lib/data'

const E = [0.16, 1, 0.3, 1] as const

interface WorksCardProps {
  expanded: boolean
  onClose: () => void
  textSize?: string
}

export default function WorksCard({
  expanded,
  onClose,
  textSize = '18vw',
}: WorksCardProps) {
  return (
    <div className="relative w-full h-full overflow-hidden" style={{ background: 'var(--card)' }}>

      {/* ── Collapsed: giant outlined label ─────────────────── */}
      <motion.div
        className="absolute"
        style={{ bottom: -2, left: -5 }}
        animate={{ opacity: expanded ? 0 : 1 }}
        transition={{ duration: 0.28, ease: 'easeOut' }}
        aria-hidden
      >
        <BigText style={{ fontSize: textSize }}>works</BigText>
      </motion.div>

      {/* Hint — collapsed state */}
      <motion.div
        className="absolute top-3 right-3"
        animate={{ opacity: expanded ? 0 : 0.45 }}
        transition={{ duration: 0.25 }}
        aria-hidden
      >
        <span
          style={{
            fontSize: 9,
            fontFamily: 'monospace',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.4)',
          }}
        >
          click to open
        </span>
      </motion.div>

      {/* ── Expanded: project list ─────────────────────────── */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            key="works-expanded"
            className="absolute inset-0 flex flex-col"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: E }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div
              className="flex-shrink-0 flex items-center justify-between"
              style={{ padding: '12px 16px 11px', borderBottom: '1px solid var(--divider)' }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-unbounded)',
                  fontSize: 11,
                  color: 'rgba(255,255,255,0.18)',
                  letterSpacing: '0.04em',
                }}
              >
                works
              </span>
              <button
                onClick={onClose}
                className="flex items-center justify-center transition-colors duration-200"
                aria-label="Close works panel"
                style={{
                  width: 26,
                  height: 26,
                  borderRadius: 6,
                  background: '#141414',
                  border: 'none',
                  color: 'rgba(255,255,255,0.35)',
                  cursor: 'pointer',
                  fontSize: 16,
                  lineHeight: 1,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#222'
                  e.currentTarget.style.color = 'rgba(255,255,255,0.7)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#141414'
                  e.currentTarget.style.color = 'rgba(255,255,255,0.35)'
                }}
              >
                ×
              </button>
            </div>

            {/* Scrollable projects */}
            <div
              className="scroll-inner flex-1 overflow-y-auto"
              style={{ padding: '12px 12px 16px', display: 'flex', flexDirection: 'column', gap: 10 }}
            >
              {projects.map((p, i) => (
                <motion.div
                  key={p.id}
                  className="project-card"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.05 + i * 0.07,
                    ease: E,
                  }}
                  style={{
                    borderRadius: 12,
                    overflow: 'hidden',
                    background: '#0c0c0c',
                    border: '1px solid #1a1a1a',
                    cursor: 'pointer',
                    flexShrink: 0,
                  }}
                >
                  {/* App mockup preview */}
                  <div style={{ padding: '10px 10px 6px' }}>
                    <AppMockup color1={p.color1} color2={p.color2} />
                  </div>

                  {/* Metadata row */}
                  <div
                    style={{
                      padding: '2px 12px 12px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-end',
                      gap: 8,
                    }}
                  >
                    <div>
                      <div
                        style={{
                          color: '#fff',
                          fontSize: 12,
                          fontWeight: 600,
                          letterSpacing: '-0.01em',
                          marginBottom: 2,
                        }}
                      >
                        {p.title}
                      </div>
                      <div style={{ color: 'rgba(255,255,255,0.32)', fontSize: 10 }}>
                        {p.subtitle}
                      </div>
                    </div>
                    <div
                      style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 3 }}
                    >
                      <span
                        style={{
                          background: '#1a1a1a',
                          color: 'rgba(255,255,255,0.35)',
                          fontSize: 8,
                          padding: '2px 7px',
                          borderRadius: 99,
                          fontFamily: 'monospace',
                          letterSpacing: '0.08em',
                          textTransform: 'uppercase',
                        }}
                      >
                        {p.tag}
                      </span>
                      <span
                        style={{
                          color: 'rgba(255,255,255,0.2)',
                          fontSize: 9,
                          fontFamily: 'monospace',
                        }}
                      >
                        {p.year}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
