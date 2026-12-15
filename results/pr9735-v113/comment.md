<!-- pairrun -->
## pairrun · ✅ 21 passed

ℹ️ TTFB in "all-accounts" fell with run order on base only (τ −0.59), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | +2% (+17 ms) (+1% … +3%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | +1% (+3 ms) (−1% … +3%) | 10.0% |
| ✅ | budget-months | TTFB | −1% (±0 ms) (−8% … +8%) | 11.8% |
| ✅ | budget-months | Main-thread CPU | −1% (−8 ms) (−2% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | +2% (+1 ms) (−4% … +7%) | 10.9% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (+1 ms) (−2% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | ±0% (+1 ms) (−2% … +2%) | 10.0% |
| ✅ | all-accounts | TTFB | +1% (±0 ms) (−6% … +9%) | 11.2% |
| ✅ | all-accounts | Main-thread CPU | ±0% (+9 ms) (±0% … +2%) | 5.0% |
| ✅ | all-accounts | Server CPU | −1% (±0 ms) (−6% … +4%) | 10.0% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (±0 ms) (−1% … +2%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | +1% (+2 ms) (−2% … +2%) | 10.0% |
| ✅ | reports | TTFB | −6% (±0 ms) (−11% … ±0%) | 10.3% |
| ✅ | reports | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Server CPU | +1% (±0 ms) (−4% … +6%) | 10.0% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `1b39a0ab14d2b99bc7747cd0a0de09309f37bfcb` at merge base `1b39a0a`; PR: `e74d5836ca0ab7d619c251b6ab35187360de6509` at `e74d583`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 19 min 4 s · raw samples: `result.json in the pairrun-results artifact`
</details>
