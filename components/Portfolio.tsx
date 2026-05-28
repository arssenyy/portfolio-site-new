'use client'

import { useState } from 'react'
import { motion, LayoutGroup } from 'framer-motion'
import ShowreelCard from '@/components/cards/ShowreelCard'
import WorksCard from '@/components/cards/WorksCard'
import AboutCard from '@/components/cards/AboutCard'
import { useBreakpoint } from '@/lib/useBreakpoint'
import type { CardState } from '@/lib/data'

const LAYOUT_SPRING = {
  type: 'spring',
  stiffness: 280,
  damping: 34,
  mass: 1.0,
} as const

// ── Flex-grow value system by state + breakpoint ─────────────
function getFlex(
  element: 'leftCol' | 'rightCol' | 'showreel' | 'works',
  active: CardState,
  bp: 'mobile' | 'tablet' | 'desktop'
) {
  const wA = active === 'works'
  const aA = active === 'about'

  if (bp === 'mobile') {
    const map: Record<typeof element, number> = {
      leftCol: 1,
      rightCol: 1,
      showreel: wA || aA ? 0.4 : 0.85,
      works: wA ? 3.8 : 1,
    }
    return map[element]
  }

  if (bp === 'tablet') {
    const map: Record<typeof element, number> = {
      leftCol: aA ? 0.68 : 1.2,
      rightCol: aA ? 1.85 : wA ? 0.55 : 0.9,
      showreel: wA ? 0.38 : 1.5,
      works: wA ? 3.3 : 1,
    }
    return map[element]
  }

  // desktop
  const map: Record<typeof element, number> = {
    leftCol: aA ? 0.72 : 1.35,
    rightCol: aA ? 2.1 : wA ? 0.58 : 1,
    showreel: wA ? 0.36 : 1.6,
    works: wA ? 3.6 : 1,
  }
  return map[element]
}

// ── Typography size per breakpoint ────────────────────────────
function getTextSize(card: 'works' | 'about', bp: 'mobile' | 'tablet' | 'desktop') {
  const sizes = {
    works: { mobile: 'clamp(70px,22vw,140px)', tablet: 'clamp(70px,18vw,160px)', desktop: 'clamp(80px,18vw,220px)' },
    about: { mobile: 'clamp(70px,22vw,140px)', tablet: 'clamp(60px,13vw,120px)', desktop: 'clamp(70px,12vw,180px)' },
  }
  return sizes[card][bp]
}

export default function Portfolio() {
  const [active, setActive] = useState<CardState>(null)
  const bp = useBreakpoint()
  const toggle = (c: 'works' | 'about') => setActive((p) => (p === c ? null : c))

  const isMobile = bp === 'mobile'
  const isDesktop = bp === 'desktop'

  const wf = (el: 'leftCol' | 'rightCol' | 'showreel' | 'works') => getFlex(el, active, bp)

  // Card border radius by breakpoint
  const r = isMobile ? 18 : 22

  return (
    <LayoutGroup>
      <main
        className="w-screen h-screen overflow-hidden"
        style={{
          background: 'var(--canvas)',
          padding: 'var(--pad)',
          display: 'flex',
          flexDirection: isMobile ? 'column' : 'row',
          gap: 'var(--gap)',
        }}
      >
        {/* ─────────────────────────────────────────────────────
            MOBILE: vertical stack
        ───────────────────────────────────────────────────── */}
        {isMobile && (
          <>
            {/* Showreel */}
            <motion.div
              layout
              layoutId="showreel"
              transition={LAYOUT_SPRING}
              style={{
                flexGrow: wf('showreel'),
                flexShrink: 1,
                flexBasis: 0,
                borderRadius: r,
                overflow: 'hidden',
                cursor: 'default',
              }}
            >
              <ShowreelCard compact />
            </motion.div>

            {/* Works */}
            <motion.div
              layout
              layoutId="works"
              transition={LAYOUT_SPRING}
              style={{
                flexGrow: wf('works'),
                flexShrink: 1,
                flexBasis: 0,
                borderRadius: r,
                overflow: 'hidden',
                cursor: active === 'works' ? 'default' : 'pointer',
                background: 'var(--card)',
              }}
              onClick={() => active !== 'works' && toggle('works')}
            >
              <WorksCard
                expanded={active === 'works'}
                onClose={() => setActive(null)}
                textSize={getTextSize('works', bp)}
              />
            </motion.div>

            {/* About */}
            <motion.div
              layout
              layoutId="about"
              transition={LAYOUT_SPRING}
              style={{
                flexGrow: active === 'about' ? 3.8 : 1,
                flexShrink: 1,
                flexBasis: 0,
                borderRadius: r,
                overflow: 'hidden',
                cursor: active === 'about' ? 'default' : 'pointer',
                background: 'var(--card)',
              }}
              onClick={() => active !== 'about' && toggle('about')}
            >
              <AboutCard
                expanded={active === 'about'}
                onClose={() => setActive(null)}
                textSize={getTextSize('about', bp)}
              />
            </motion.div>
          </>
        )}

        {/* ─────────────────────────────────────────────────────
            TABLET + DESKTOP: 2-column layout
        ───────────────────────────────────────────────────── */}
        {!isMobile && (
          <>
            {/* Left column */}
            <motion.div
              layout
              transition={LAYOUT_SPRING}
              style={{
                flexGrow: wf('leftCol'),
                flexShrink: 1,
                flexBasis: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--gap)',
                minWidth: 0,
              }}
            >
              {/* Showreel card */}
              <motion.div
                layout
                layoutId="showreel"
                transition={LAYOUT_SPRING}
                style={{
                  flexGrow: wf('showreel'),
                  flexShrink: 1,
                  flexBasis: 0,
                  borderRadius: r,
                  overflow: 'hidden',
                  cursor: 'default',
                }}
              >
                <ShowreelCard compact={!isDesktop} />
              </motion.div>

              {/* Works card */}
              <motion.div
                layout
                layoutId="works"
                transition={LAYOUT_SPRING}
                style={{
                  flexGrow: wf('works'),
                  flexShrink: 1,
                  flexBasis: 0,
                  borderRadius: r,
                  overflow: 'hidden',
                  cursor: active === 'works' ? 'default' : 'pointer',
                  background: 'var(--card)',
                }}
                onClick={() => active !== 'works' && toggle('works')}
              >
                <WorksCard
                  expanded={active === 'works'}
                  onClose={() => setActive(null)}
                  textSize={getTextSize('works', bp)}
                />
              </motion.div>
            </motion.div>

            {/* Right column: About card */}
            <motion.div
              layout
              layoutId="about"
              transition={LAYOUT_SPRING}
              style={{
                flexGrow: wf('rightCol'),
                flexShrink: 1,
                flexBasis: 0,
                borderRadius: r,
                overflow: 'hidden',
                cursor: active === 'about' ? 'default' : 'pointer',
                background: 'var(--card)',
              }}
              onClick={() => active !== 'about' && toggle('about')}
            >
              <AboutCard
                expanded={active === 'about'}
                onClose={() => setActive(null)}
                textSize={getTextSize('about', bp)}
              />
            </motion.div>
          </>
        )}
      </main>
    </LayoutGroup>
  )
}
