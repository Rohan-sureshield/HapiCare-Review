/**
 * Brand intro shown when a visitor first arrives (once per browser session).
 *
 * Built as a static HTML string and injected into every page at build time, outside the React
 * root, so it paints before JavaScript loads. The whole sequence is CSS-driven (src/styles/intro.css),
 * so it also plays and clears itself without JavaScript. The small inline script only handles:
 * once-per-session, Skip, Esc/click to skip, "Replay intro", and telling the page when to animate in.
 *
 * Timeline (seconds)
 *   0.25–1.30  eight logo dots pop in one by one
 *   1.00–1.55  the light-blue shape connects the corner dots
 *   1.50–2.05  the mark slides left to make room
 *   1.75–3.50  "happier and safer." rises in, holds
 *   3.50–3.90  tagline fades away
 *   3.80–4.75  "HapiCare" letters rise in one by one, then a light sweep, holds
 *   5.95–6.95  the blue panel lifts away and the site animates in
 */
import {
  MARK_CORNERS,
  MARK_CORNER_R,
  MARK_DOTS,
  MARK_DOT_R,
  MARK_LIGHT_PATH,
  MARK_VIEWBOX,
  WORDMARK_LETTERS,
  WORDMARK_VIEWBOX,
} from './logoData';

export const INTRO_SITE_IN_MS = 6150;
export const INTRO_DONE_MS = 6900;

/** Corner, dot, corner, dot… clockwise from top-left, so the pop-in travels around the mark. */
function popOrder(): { x: number; y: number; r: number; kind: 'c' | 'd' }[] {
  const out: { x: number; y: number; r: number; kind: 'c' | 'd' }[] = [];
  for (let i = 0; i < 4; i++) {
    out.push({ x: MARK_CORNERS[i][0], y: MARK_CORNERS[i][1], r: MARK_CORNER_R, kind: 'c' });
    out.push({ x: MARK_DOTS[i][0], y: MARK_DOTS[i][1], r: MARK_DOT_R, kind: 'd' });
  }
  return out;
}

export function introHtml(): string {
  const dots = popOrder()
    .map(
      (p, i) =>
        `<circle class="ix-dot ix-dot--${p.kind}" style="--i:${i};transform-origin:${p.x}px ${p.y}px" cx="${p.x}" cy="${p.y}" r="${p.r}"/>`,
    )
    .join('');
  const ripples = popOrder()
    .map(
      (p, i) =>
        `<circle class="ix-ping" style="--i:${i};transform-origin:${p.x}px ${p.y}px" cx="${p.x}" cy="${p.y}" r="${p.r}"/>`,
    )
    .join('');
  // The light sweep is masked to the letter shapes so it never shows as a box.
  const maskSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${WORDMARK_VIEWBOX}">${WORDMARK_LETTERS.map(
    (l) => `<path fill-rule="evenodd" d="${l.d}"/>`,
  ).join('')}</svg>`;
  const mask = `url('data:image/svg+xml;utf8,${encodeURIComponent(maskSvg)}')`;
  const letters = WORDMARK_LETTERS.map(
    (l, i) => `<path class="ix-l${l.care ? ' ix-l--care' : ''}" style="--i:${i}" fill-rule="evenodd" d="${l.d}"/>`,
  ).join('');

  return `<div id="hc-intro" class="ix" role="region" aria-label="HapiCare. Happier and safer.">
  <div class="ix__bg" aria-hidden="true"><i class="ix__glow ix__glow--a"></i><i class="ix__glow ix__glow--b"></i><i class="ix__grid"></i><i class="ix__grain"></i></div>
  <div class="ix__stage" aria-hidden="true">
    <div class="ix__lockup">
      <svg class="ix__mark" viewBox="${MARK_VIEWBOX}" overflow="visible">
        <g class="ix__pings">${ripples}</g>
        <path class="ix__light" d="${MARK_LIGHT_PATH}"/>
        ${dots}
        <circle class="ix__ring" cx="83.5" cy="84.5" r="84"/>
      </svg>
      <div class="ix__slot">
        <p class="ix__tag"><span class="ix__w"><span>happier</span></span><span class="ix__w ix__w--b"><span>and safer.</span></span></p>
        <div class="ix__word"><svg viewBox="${WORDMARK_VIEWBOX}">${letters}</svg><i class="ix__sheen" style="-webkit-mask-image:${mask};mask-image:${mask}"></i></div>
      </div>
    </div>
    <p class="ix__foot"><span>Medical staff operations platform</span></p>
  </div>
  <button type="button" class="ix__skip" data-intro-skip>Skip intro</button>
</div>`;
}

/** Runs in <head> before first paint. Decides whether this visit plays the intro. */
export const introHeadScript = `<script>(function(){var d=document.documentElement;d.classList.add('js');var seen=false;try{seen=sessionStorage.getItem('hc-intro')==='1';if(/[?&]intro\\b/.test(location.search))seen=false;sessionStorage.setItem('hc-intro','1')}catch(e){}d.classList.add(seen?'intro-skip':'intro-play');if(!seen)d.classList.add('intro-lock');})();</script>`;

/** Runs right after the intro markup. Controls timing, skipping and replay. */
export const introBodyScript = `<script>(function(){var d=document.documentElement,timers=[];
function q(){return document.getElementById('hc-intro')}
function siteIn(){d.classList.remove('intro-lock');d.classList.add('site-in')}
function gone(){var el=q();if(el)el.classList.add('is-gone')}
function clear(){timers.forEach(clearTimeout);timers=[]}
function skip(){var el=q();if(!el||el.classList.contains('is-gone')||el.classList.contains('is-exiting'))return;clear();el.classList.add('is-exiting');timers.push(setTimeout(siteIn,120),setTimeout(gone,700))}
function bind(el){var b=el.querySelector('[data-intro-skip]');if(b)b.addEventListener('click',function(e){e.stopPropagation();skip()});el.addEventListener('click',skip)}
function play(){var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
timers.push(setTimeout(siteIn,reduce?1300:${INTRO_SITE_IN_MS}),setTimeout(gone,reduce?1900:${INTRO_DONE_MS}))}
document.addEventListener('keydown',function(e){if(e.key==='Escape'||e.key==='Enter'||e.key===' ')skip()});
var el=q();if(!el)return;bind(el);
if(d.classList.contains('intro-skip')){el.classList.add('is-gone');siteIn()}else{var s=el.querySelector('[data-intro-skip]');if(s)try{s.focus({preventScroll:true})}catch(e){}play()}
window.hcIntro={replay:function(){var old=q();if(!old)return;clear();var fresh=old.cloneNode(true);fresh.classList.remove('is-gone','is-exiting');old.parentNode.replaceChild(fresh,old);d.classList.remove('site-in','intro-skip');d.classList.add('intro-play','intro-lock');window.scrollTo(0,0);bind(fresh);play()}};
})();</script>`;
