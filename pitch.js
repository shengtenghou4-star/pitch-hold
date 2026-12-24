const NOTE = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];
const KEYN = ['C', '#C', 'D', '♭E', 'E', 'F', '#F', 'G', '♭A', 'A', '♭B', 'B'];
const JP = ['1', '#1', '2', '♭3', '3', '4', '#4', '5', '#5', '6', '♭7', '7'];
const SOL = ['do', 'di', 're', 'me', 'mi', 'fa', 'fi', 'sol', 'si', 'la', 'te', 'ti'];
const m2f = m => 440 * Math.pow(2, (m - 69) / 12);
const f2m = f => 69 + 12 * Math.log2(f / 440);
const pc = m => ((Math.round(m) % 12) + 12) % 12;
const nname = m => NOTE[pc(m)] + (Math.floor(Math.round(m) / 12) - 1);
function createYin(N) {
  const W = N >> 1;
  const d = new Float64Array(W + 2), cm = new Float64Array(W + 2);
  return function (x, sr, fmin, fmax, thr) {
    const tMin = Math.max(2, Math.floor(sr / fmax));
    const tMax = Math.min(W - 1, Math.ceil(sr / fmin));
    for (let t = 1; t <= tMax + 1; t++) {
      let s = 0;
      for (let j = 0; j < W; j++) { const v = x[j] - x[j + t]; s += v * v; }
      d[t] = s;
    }
    cm[0] = 1; let run = 0;
    for (let t = 1; t <= tMax + 1; t++) { run += d[t]; cm[t] = run > 0 ? d[t] * t / run : 1; }
    let tau = -1;
    for (let t = tMin; t <= tMax; t++) {
      if (cm[t] < thr) { while (t + 1 <= tMax && cm[t + 1] < cm[t]) t++; tau = t; break; }
    }
    if (tau < 0) {
      let mv = Infinity, mt = -1;
      for (let t = tMin; t <= tMax; t++) if (cm[t] < mv) { mv = cm[t]; mt = t; }
      if (mt < 0 || mv > 0.45) return { f: 0, conf: mt < 0 ? 0 : 1 - Math.min(1, mv) };
      tau = mt;
    }
    let bt = tau;
    if (tau > 1 && tau <= tMax) {
      const a = cm[tau - 1], b = cm[tau], c = cm[tau + 1];
      const den = a - 2 * b + c;
      if (den > 1e-12) bt = tau + 0.5 * (a - c) / den;
    }
    return { f: sr / bt, conf: 1 - cm[tau] };
  };
}
function decimate(raw, dec, out) {
  const N = out.length;
  for (let i = 0; i < N; i++) { let s = 0; const b = i * dec; for (let k = 0; k < dec; k++) s += raw[b + k]; out[i] = s / dec; }
  return out;
}
function rmsOf(a) { let s = 0; for (let i = 0; i < a.length; i++) s += a[i] * a[i]; return Math.sqrt(s / a.length); }
