/**
 * Official HapiCare logo, drawn from vector data traced from the brand PNG
 * (src/brand/logoData.ts). Vector keeps it crisp at any size and lets the dots animate.
 */
import {
  MARK_DOTS,
  MARK_DOT_R,
  MARK_LIGHT_PATH,
  WORDMARK_LETTERS,
  WORDMARK_RATIO,
} from '../../brand/logoData';

export function Mark({ size = 34, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 168 169"
      width={size}
      height={size}
      className={`mark ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <path className="mark__light" d={MARK_LIGHT_PATH} />
      {MARK_DOTS.map(([x, y], i) => (
        <circle
          key={i}
          className="mark__dot"
          style={{ ['--i' as string]: i, transformOrigin: `${x}px ${y}px` }}
          cx={x}
          cy={y}
          r={MARK_DOT_R}
        />
      ))}
    </svg>
  );
}

export function Logo({ height = 34, tone = 'color' }: { height?: number; tone?: 'color' | 'white' }) {
  const wordH = height * 0.62;
  return (
    <span className={`logo logo--${tone}`} role="img" aria-label="HapiCare">
      <Mark size={height} />
      <svg
        viewBox={`0 0 ${Math.round(WORDMARK_RATIO * 114)} 114`}
        height={wordH}
        width={wordH * WORDMARK_RATIO}
        className="logo__word"
        aria-hidden="true"
        focusable="false"
      >
        {WORDMARK_LETTERS.map((l, i) => (
          <path key={i} d={l.d} fillRule="evenodd" className={l.care ? 'logo__care' : 'logo__hapi'} />
        ))}
      </svg>
    </span>
  );
}
