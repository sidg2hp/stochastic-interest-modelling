import { $, download, chart } from "./common.mjs";
import { yieldAt, simulate, feller } from "./model.mjs";
let seed = 42,
  curve = [];
function params() {
  return {
    r: +$("r").value / 100,
    theta: +$("theta").value / 100,
    k: +$("k").value,
    sigma: +$("sigma").value,
  };
}
function render() {
  const p = params();
  ["r", "theta", "k", "sigma"].forEach(
    (id) =>
      ($(id + "-value").textContent =
        $(id).value + (["r", "theta"].includes(id) ? "%" : "")),
  );
  curve = Array.from({ length: 120 }, (_, i) => ({
    t: (i + 1) / 4,
    y: yieldAt((i + 1) / 4, p) * 100,
  }));
  const yields = curve.map((x) => x.y);
  $("curve").innerHTML = chart(
    [{ values: yields, color: "#2748db", width: 3 }],
    {
      max: Math.max(2, ...yields) * 1.15,
      min: 0,
      xLabel: "Time to maturity · 0.25 to 30 years",
      yLabel: "Annualized yield · %",
      xMin: 0.25,
      xMax: 30,
      xTicks: [0.25, 5, 10, 20, 30],
    },
  );
  const paths = simulate(p, seed);
  $("paths").innerHTML = chart(
    paths.map((values) => ({
      values: values.map((v) => v * 100),
      color: "#2748db",
      opacity: 0.22,
    })),
    {
      max: Math.max(2, ...paths.flat().map((v) => v * 100)) * 1.05,
      xLabel: "Scenario time · 0 to 5 years",
      yLabel: "Short rate · %",
      xMin: 0,
      xMax: 5,
      xTicks: [0, 1, 2, 3, 4, 5],
    },
  );
  const ok = feller(p);
  $("feller").textContent = ok
    ? "✓ Feller condition holds: 2κθ ≥ σ². Continuous CIR stays positive."
    : "Feller condition not met. Zero is accessible in the continuous CIR model.";
  $("stats").innerHTML =
    `<div><strong>${(yieldAt(2, p) * 100).toFixed(2)}%</strong><span>2-year model yield</span></div><div><strong>${(yieldAt(10, p) * 100).toFixed(2)}%</strong><span>10-year model yield</span></div><div><strong>${((yieldAt(10, p) - yieldAt(0.25, p)) * 10000).toFixed(0)} bp</strong><span>10-year / 3-month spread</span></div>`;
}
["r", "theta", "k", "sigma"].forEach((id) => ($(id).oninput = render));
$("reseed").onclick = () => {
  seed++;
  render();
};
$("reset").onclick = () => {
  Object.entries({ r: 5, theta: 4, k: 0.6, sigma: 0.12 }).forEach(
    ([k, v]) => ($(k).value = v),
  );
  seed = 42;
  render();
};
$("export").onclick = () =>
  download(
    "cir-yield-curve.csv",
    "maturity_years,model_yield_percent\n" +
      curve.map((x) => `${x.t},${x.y}`).join("\n"),
    "text/csv",
  );
render();
