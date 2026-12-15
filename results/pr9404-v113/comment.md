<!-- pairrun -->
## pairrun · ⚠️ 1 warning · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months | TTFB | 2 ms | 2 ms | +17% (±0 ms) (+6% … +27%) | Slower |

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | +1% (+8 ms) (−1% … +2%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | +2% (+7 ms) (±0% … +4%) | 10.0% |
| ✅ | budget-months | Main-thread CPU | ±0% (+6 ms) (−1% … +2%) | 5.0% |
| ✅ | budget-months | Server CPU | −1% (±0 ms) (−4% … +3%) | 10.0% |
| ✅ | budget-months | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (+5 ms) (−1% … +2%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | +2% (+6 ms) (+1% … +3%) | 10.0% |
| ✅ | all-accounts | TTFB | −1% (±0 ms) (−7% … +5%) | 10.0% |
| ✅ | all-accounts | Main-thread CPU | −1% (−17 ms) (−2% … ±0%) | 5.0% |
| ✅ | all-accounts | Server CPU | −5% (−4 ms) (−11% … ±0%) | 10.6% |
| ✅ | all-accounts | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | +1% (+9 ms) (−1% … +2%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | +1% (+4 ms) (±0% … +3%) | 10.0% |
| ✅ | reports | TTFB | −3% (±0 ms) (−15% … +6%) | 20.1% |
| ✅ | reports | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Server CPU | −1% (−1 ms) (−6% … +5%) | 10.0% |
| ✅ | reports | Requests in all | 94, unchanged (every run) | any change in every run |
</details>

<details><summary>Screenshots of the slower flows</summary>

In the results folder, next to result.json:

- budget-months · open app: base `diagnostics/budget-months-base-126.step-1.png`, PR `diagnostics/budget-months-pr-127.step-1.png`
- budget-months · create demo budget: base `diagnostics/budget-months-base-126.step-2.png`, PR `diagnostics/budget-months-pr-127.step-2.png`
- budget-months · next month: base `diagnostics/budget-months-base-126.step-3.png`, PR `diagnostics/budget-months-pr-127.step-3.png`
- budget-months · previous months: base `diagnostics/budget-months-base-126.step-4.png`, PR `diagnostics/budget-months-pr-127.step-4.png`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `04eae7131bfcf1572fe7124642be9da0e1360c08` at merge base `04eae71`; PR: `c6369c309621d816bfaa2629705eb7355a96df8f` at `c6369c3`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 20 min 50 s · raw samples: `result.json in the pairrun-results artifact`
</details>
