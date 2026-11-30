export function feller({ k, theta, sigma }) {
  return 2 * k * theta >= sigma * sigma;
}
export function yieldAt(t, { r, k, theta, sigma }) {
  if (t <= 0) return r;
  const h = Math.sqrt(k * k + 2 * sigma * sigma),
    e = Math.exp(h * t),
    den = (k + h) * (e - 1) + 2 * h;
  const b = (2 * (e - 1)) / den;
  const logA =
    ((2 * k * theta) / (sigma * sigma)) *
    (Math.log(2 * h) + ((k + h) * t) / 2 - Math.log(den));
  return (b * r - logA) / t;
}
export function simulate(p, seed = 42) {
  let state = seed >>> 0;
  const rand = () => {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    return (state + 0.5) / 4294967296;
  };
  return Array.from({ length: 16 }, () => {
    let r = p.r;
    const path = [r];
    for (let i = 0; i < 1260; i++) {
      const z =
        Math.sqrt(-2 * Math.log(rand())) * Math.cos(2 * Math.PI * rand());
      r = Math.max(
        0,
        r +
          (p.k * (p.theta - r)) / 252 +
          p.sigma * Math.sqrt(Math.max(0, r) / 252) * z,
      );
      if (i % 10 === 9) path.push(r);
    }
    return path;
  });
}
