/**
 * The five static-hero conditions from the 10k-websites skill. A visitor who
 * matches any one of them keeps the static hero. The same five strings are
 * mirrored, character for character, in components/hero/hero.css.
 */
export const HERO_GATES = [
  "(max-width: 720px)",
  "(orientation: portrait) and (max-width: 1024px)",
  "(orientation: portrait) and (pointer: coarse)",
  "(orientation: landscape) and (pointer: coarse) and (max-height: 560px)",
  "(prefers-reduced-motion: reduce)",
] as const;

export const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

/**
 * Runs in the document head before first paint. It sets data-hero on <html>
 * so the right hero layout is drawn from the first frame, keeps it current if
 * the window or a setting changes before the page hydrates, and falls back to
 * the static hero if the scroll engine has not reported in after five seconds.
 */
export const heroBootScript = `(function(){try{var d=document.documentElement,g=${JSON.stringify(
  HERO_GATES,
)},m=g.map(function(q){return window.matchMedia(q)});function s(){if(window.__heroFailed){d.dataset.hero="static";return}d.dataset.hero=m.some(function(x){return x.matches})?"static":"armed"}s();m.forEach(function(x){x.addEventListener&&x.addEventListener("change",s)});window.addEventListener("load",function(){setTimeout(function(){if(!window.__heroReady&&document.querySelector("[data-hero-root]")){window.__heroFailed=true;s()}},5000)})}catch(e){document.documentElement.dataset.hero="static"}})();`;

/**
 * Runs in the document head before first paint. It marks the page as scripted
 * so that the entrances in the stylesheet apply, and takes the mark away
 * again if the site's own script has not reported in after four seconds, so
 * that a failed download can never leave content held back.
 */
export const revealBootScript = `(function(){var d=document.documentElement;d.setAttribute("data-js","");setTimeout(function(){if(!window.__revealReady)d.removeAttribute("data-js")},4000)})();`;
