// 시간을 붙잡는다. __run(초)를 부를 때만 1/60초씩 흐르고, 중간 장은 안 그린다. 소리는 가짜.
(() => {
  let now = 1000, id = 0, q = new Map();
  window.requestAnimationFrame = f => (q.set(++id, f), id); window.cancelAnimationFrame = i => q.delete(i); performance.now = () => now;
  const one = () => { now += 1000 / 60; const r = q; q = new Map(); for (const f of r.values()) f(now); };
  window.__run = sec => { const n = Math.round(sec * 60), gfx = window.__bs.gfx, r = gfx.render; gfx.render = () => {}; for (let i = 0; i < n; i++) { if (i === n - 1) gfx.render = r; one(); } gfx.render = r; };
  window.__one = one;
  const par = () => ({ value: 0, setValueAtTime() {}, linearRampToValueAtTime() {}, exponentialRampToValueAtTime() {}, setTargetAtTime() {}, cancelScheduledValues() {} });
  const node = () => ({ connect: o => o, disconnect() {}, start() {}, stop() {}, gain: par(), frequency: par(), Q: par(), threshold: par(), ratio: par(), playbackRate: par(), detune: par() });
  class A { constructor() { this.state = 'running'; this.sampleRate = 8000; this.destination = node(); } get currentTime() { return now / 1000; } resume() {} createBuffer(c, n) { const d = new Float32Array(n); return { getChannelData: () => d }; } }
  for (const k of ['Oscillator', 'BufferSource', 'Gain', 'BiquadFilter', 'DynamicsCompressor']) A.prototype['create' + k] = node; window.AudioContext = window.webkitAudioContext = A;
})();
