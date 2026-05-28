'use client'

import { AnimatePresence, motion } from 'framer-motion'
import BigText from '@/components/ui/BigText'
import { bio, skills, socials } from '@/lib/data'

const E = [0.16, 1, 0.3, 1] as const

interface AboutCardProps {
  expanded: boolean
  onClose: () => void
  textSize?: string
}

export default function AboutCard({
  expanded,
  onClose,
  textSize = '12vw',
}: AboutCardProps) {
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
        <BigText style={{ fontSize: textSize }}>about</BigText>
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

      {/* ── Expanded: bio content ──────────────────────────── */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            key="about-expanded"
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
                about
              </span>
              <button
                onClick={onClose}
                aria-label="Close about panel"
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
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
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

            {/* Scrollable content */}
            <div
              className="scroll-inner flex-1 overflow-y-auto"
              style={{
                padding: '22px 16px 24px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 0,
              }}
            >
              {/* Avatar */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.05, ease: E }}
                style={{
                  width: 62,
                  height: 62,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 26,
                  marginBottom: 14,
                  border: '2px solid #1a1a1a',
                  flexShrink: 0,
                }}
              >
                🧑‍🎨
              </motion.div>

              {/* Social links */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.1, ease: E }}
                style={{ display: 'flex', gap: 8, marginBottom: 14 }}
              >
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: '50%',
                      background: s.bg,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'rgba(255,255,255,0.8)',
                      fontSize: 9,
                      fontFamily: 'monospace',
                      fontWeight: 700,
                      textDecoration: 'none',
                      textTransform: 'uppercase',
                      transition: 'opacity 0.2s',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.7')}
                    onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
                    aria-label={`Social: ${s.label}`}
                  >
                    {s.label}
                  </a>
                ))}
              </motion.div>

              {/* Download CV */}
              <motion.a
                href="/cv.pdf"
                download
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.15, ease: E }}
                className="hover-line"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4,
                  color: 'rgba(255,255,255,0.4)',
                  fontSize: 10,
                  fontFamily: 'monospace',
                  textDecoration: 'none',
                  letterSpacing: '0.07em',
                  marginBottom: 20,
                  paddingBottom: 4,
                  borderBottom: '1px solid #222',
                }}
              >
                download cv ↓
              </motion.a>

              {/* Bio paragraphs */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 11, width: '100%' }}>
                {bio.map((b, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.18 + i * 0.06, ease: E }}
                    style={{
                      color: b.primary ? '#fff' : 'rgba(255,255,255,0.42)',
                      fontSize: b.primary ? 13 : 11.5,
                      lineHeight: 1.65,
                      textAlign: 'center',
                      fontWeight: b.primary ? 500 : 400,
                      margin: 0,
                    }}
                  >
                    {b.text}
                  </motion.p>
                ))}
              </div>

              {/* Skills pills */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.45, ease: E }}
                style={{
                  marginTop: 20,
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 6,
                  justifyContent: 'center',
                }}
              >
                {skills.slice(0, 8).map((s) => (
                  <span
                    key={s}
                    style={{
                      background: '#111',
                      border: '1px solid #222',
                      color: 'rgba(255,255,255,0.35)',
                      fontSize: 9,
                      padding: '3px 9px',
                      borderRadius: 99,
                      fontFamily: 'monospace',
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                    }}
                  >
                    {s}
                  </span>
                ))}
              </motion.div>

              {/* More skills link */}
              <motion.a
                href="#"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.55, ease: E }}
                style={{
                  marginTop: 16,
                  color: 'rgba(255,255,255,0.2)',
                  fontSize: 9,
                  fontFamily: 'monospace',
                  textDecoration: 'none',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.5)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.2)')}
              >
                More Skills →
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
