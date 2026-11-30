# Term Structure · Rate observatory — free web demo

A hands-on CIR model observatory: explore yield curves, seeded rate scenarios and the Feller boundary.

The original research/native/backend files are preserved. The browser implementation is in `web/`; Vercel serves that directory with no build dependencies, API keys, database, or paid compute.

Run locally: `python -m http.server 8080 --directory web`. Test the calculation/data boundary with `node --test web/model.test.mjs`.

The browser runs analytical single-factor CIR bond yields and seeded full-truncation Euler scenarios. Parameters are illustrative and user controlled, not fitted to historical observations. It does not rerun notebook MLE, Kalman fitting or two-factor experiments. Repository-reported R² is separate from sandbox calculations. This is a model explorer, not a market forecast.

Design: Swiss scientific journal, cobalt ink, large serif typography and annotated curves. Responsive layouts, keyboard-operable controls, reduced-motion support, text alternatives for charts, and downloadable outputs are included.
