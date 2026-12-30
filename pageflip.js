/* Sneaker Archive: content-aware page turn, preserving existing models and layout. */
(() => {
  'use strict';
  const css = `
  .magazine { perspective: 1800px; }
  .sa-turn-layer { position:absolute; inset:0; z-index:50; pointer-events:none; overflow:hidden; }
  .sa-half { position:absolute; top:0; bottom:0; width:50%; overflow:hidden; pointer-events:none; }
  .sa-half.left { left:0; }
  .sa-half.right { right:0; }
  .sa-snapshot { position:absolute !important; top:0 !important; left:0 !important; width:200% !important; height:100% !important; min-height:0 !important; margin:0 !important; overflow:hidden !important; box-shadow:none !important; transform:none !important; perspective:none !important; }
  .sa-half.right .sa-snapshot { left:-100% !important; }
  .sa-flipping { transform-style:preserve-3d; backface-visibility:visible; }
  .sa-flipping.next { left:50%; transform-origin:left center; animation:sa-next 1050ms cubic-bezier(.42,.02,.18,1) both; }
  .sa-flipping.previous { left:0; transform-origin:right center; animation:sa-prev 1050ms cubic-bezier(.42,.02,.18,1) both; }
  .sa-flipping::after { content:""; position:absolute; inset:0; backface-visibility:hidden; transform:rotateY(180deg); background:linear-gradient(90deg,#c5c5c5,#f7f7f7 30%,#e2e2e2 85%,#bcbcbc); }
  .sa-flipping.next::after { box-shadow:-15px 0 30px #0002; }
  .sa-flipping.previous::after { box-shadow:15px 0 30px #0002; }
  @keyframes sa-next { 0%{transform:rotateY(0deg);filter:brightness(1)} 50%{opacity:.92} 51%{transform:rotateY(-90deg);opacity:0} 100%{transform:rotateY(-90deg);opacity:0} }
  @keyframes sa-prev { 0%{transform:rotateY(0deg);filter:brightness(1)} 50%{opacity:.92} 51%{transform:rotateY(90deg);opacity:0} 100%{transform:rotateY(90deg);opacity:0} }
  @media(max-width:800px){.sa-turn-layer{display:none !important}.magazine.sa-mobile-turn{animation:sa-mobile 350ms ease-in-out}} 
  @keyframes sa-mobile{0%{opacity:.5;transform:translateX(10px)}100%{opacity:1;transform:translateX(0)}}
  @media(prefers-reduced-motion:reduce){.sa-flipping{animation:none !important}.magazine.sa-mobile-turn{animation:none !important}}
  `;
  const style = document.createElement('style');
  style.textContent = css;
  document.head.append(style);

  // Preload nearby main cutouts to reduce image decoding during navigation.
  if (typeof sneakers !== "undefined") sneakers.forEach(s => { const im = new Image(); im.src = s.image; });

  function snapshot(magazine) {
    const copy = magazine.cloneNode(true);
    copy.removeAttribute('id');
    copy.classList.add('sa-snapshot');
    copy.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
    copy.querySelectorAll('button, a, select').forEach(el => { el.tabIndex = -1; });
    copy.querySelectorAll('.page-flip, .sa-turn-layer').forEach(el => el.remove());
    return copy;
  }
  function half(side, magazine) {
    const el = document.createElement('div');
    el.className = 'sa-half ' + side;
    el.append(snapshot(magazine));
    return el;
  }
  // Existing onclick callbacks refer to `go` at click time, so replace it without
  // touching the sneakers array, render(), image positioning, or gallery functions.
  go = function(index) {
    if (turning || index < 0 || index >= sneakers.length || index === current) return;
    turning = true;
    const magazine = document.getElementById('magazine');
    const mobile = window.matchMedia('(max-width:800px)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
    if (mobile || reduced) {
      current = index;
      render();
      if (!reduced) {
        magazine.classList.remove('sa-mobile-turn');
        void magazine.offsetWidth;
        magazine.classList.add('sa-mobile-turn');
      }
      setTimeout(() => { magazine.classList.remove('sa-mobile-turn'); turning = false; }, reduced ? 0 : 360);
      return;
    }
    const direction = index > current ? 'next' : 'previous';
    const layer = document.createElement('div');
    layer.className = 'sa-turn-layer';
    const staticSide = half(direction === 'next' ? 'left' : 'right', magazine);
    const movingSide = half(direction === 'next' ? 'right' : 'left', magazine);
    movingSide.classList.add('sa-flipping', direction);
    staticSide.style.transition = 'opacity 120ms ease';
    layer.append(staticSide, movingSide);
    magazine.append(layer);
    current = index;
    render();
    // Start after the next frame so layout and image compositing settle.
    movingSide.style.animationPlayState = "paused";
    requestAnimationFrame(() => requestAnimationFrame(() => { movingSide.style.animationPlayState = "running"; }));
    setTimeout(() => { staticSide.style.opacity = "0"; }, 525);
    setTimeout(() => { layer.remove(); turning = false; }, 1080);
  };
})();
