import { Fragment } from 'react'

export type Segment = { text: string; className?: string }

/**
 * Renders text as masked words (each word clipped by its own line box) so a
 * GSAP tween on `.split-word` can rise them in from below. Screen readers get
 * the plain sentence via aria-label on the parent element.
 */
export default function SplitWords({ segments, wordClass = '' }: { segments: Segment[]; wordClass?: string }) {
  return (
    <>
      {segments.map((seg, si) =>
        seg.text
          .split(' ')
          .filter(Boolean)
          .map((w, wi) => (
            <Fragment key={`${si}-${wi}`}>
              <span className="inline-block overflow-hidden pb-[0.08em] align-top -mb-[0.08em]" aria-hidden="true">
                <span className={`split-word inline-block will-change-transform ${seg.className ?? ''} ${wordClass}`}>{w}</span>
              </span>{' '}
            </Fragment>
          )),
      )}
    </>
  )
}

export const plain = (segments: Segment[]) => segments.map((s) => s.text).join(' ')
