// Paper-flap sound when a header card drops on hover.
// Each hover picks a different note from a major pentatonic scale (Animal Crossing style).
(() => {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC || !matchMedia('(hover: hover)').matches) return;
  const NOTES = [-5, -3, 0, 2, 4, 7];   // semitones from the original pitch
  const VOL = 0.48;
  let ctx = null, buf = null, last = -1;
  fetch('sounds/tab-flap.wav').then(r => r.arrayBuffer()).then(a => {
    ctx = new AC();
    ctx.decodeAudioData(a, d => buf = d);
  }).catch(() => {});
  // Browsers keep audio muted until the visitor clicks, taps or types once on the page.
  const wake = () => { if (ctx && ctx.state === 'suspended') ctx.resume(); };
  ['pointerdown', 'keydown'].forEach(t => addEventListener(t, wake, { capture: true }));
  const play = () => {
    if (!buf || ctx.state !== 'running') return;
    let i; do { i = Math.floor(Math.random() * NOTES.length); } while (i === last);
    last = i;
    const src = ctx.createBufferSource(), g = ctx.createGain();
    src.buffer = buf; src.playbackRate.value = Math.pow(2, NOTES[i] / 12);
    g.gain.value = VOL; src.connect(g).connect(ctx.destination); src.start();
  };
  document.querySelectorAll('.jd-header .jd-seg a:not([aria-current])')
    .forEach(a => a.addEventListener('mouseenter', play));
})();
