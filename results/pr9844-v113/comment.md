<!-- pairrun -->
## pairrun · ✅ 21 passed

ℹ️ TTFB in "reports" fell with run order on base only (τ −0.54), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | −1% (−7 ms) (−1% … ±0%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | ±0% (+1 ms) (−1% … +2%) | 10.0% |
| ✅ | budget-months | TTFB | −2% (±0 ms) (−10% … +5%) | 12.5% |
| ✅ | budget-months | Main-thread CPU | ±0% (−3 ms) (−1% … ±0%) | 5.0% |
| ✅ | budget-months | Server CPU | +3% (+2 ms) (−3% … +8%) | 10.0% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | −1% (−5 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | ±0% (±0 ms) (−1% … +2%) | 10.0% |
| ✅ | all-accounts | TTFB | ±0% (±0 ms) (−8% … +10%) | 16.9% |
| ✅ | all-accounts | Main-thread CPU | ±0% (−6 ms) (−1% … ±0%) | 5.0% |
| ✅ | all-accounts | Server CPU | +1% (+1 ms) (−3% … +7%) | 10.0% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | ±0% (−1 ms) (−2% … +1%) | 10.0% |
| ✅ | reports | TTFB | +4% (±0 ms) (−2% … +10%) | 10.0% |
| ✅ | reports | Main-thread CPU | +1% (+8 ms) (−1% … +2%) | 5.0% |
| ✅ | reports | Server CPU | +2% (+1 ms) (−5% … +7%) | 10.3% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `64bb3214d5cf2a7e51d6e89585448950859a6ae5` at merge base `64bb321`; PR: `296a2aa74e0c4cf34704e2632e974f407373a057` at `296a2aa`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 18 min 50 s · raw samples: `result.json in the pairrun-results artifact`
</details>
