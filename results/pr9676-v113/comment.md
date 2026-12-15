<!-- pairrun -->
## pairrun · ✅ 21 passed

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (+3 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | ±0% (−1 ms) (−2% … +1%) | 10.0% |
| ✅ | budget-months | TTFB | −3% (±0 ms) (−11% … +11%) | 16.7% |
| ✅ | budget-months | Main-thread CPU | ±0% (−4 ms) (−1% … ±0%) | 5.0% |
| ✅ | budget-months | Server CPU | +2% (+1 ms) (−3% … +9%) | 12.2% |
| ✅ | budget-months | Requests in all | 89, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (−3 ms) (−2% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | +1% (+2 ms) (−1% … +2%) | 10.0% |
| ✅ | all-accounts | TTFB | +3% (±0 ms) (−7% … +13%) | 14.8% |
| ✅ | all-accounts | Main-thread CPU | +1% (+16 ms) (±0% … +2%) | 5.0% |
| ✅ | all-accounts | Server CPU | +2% (+1 ms) (−4% … +7%) | 10.0% |
| ✅ | all-accounts | Requests in all | 89, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | +1% (+7 ms) (−1% … +2%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | +2% (+7 ms) (±0% … +4%) | 10.0% |
| ✅ | reports | TTFB | +2% (±0 ms) (−7% … +19%) | 25.4% |
| ✅ | reports | Main-thread CPU | ±0% (−6 ms) (−1% … ±0%) | 5.0% |
| ✅ | reports | Server CPU | +5% (+3 ms) (−1% … +10%) | 10.0% |
| ✅ | reports | Requests in all | 93, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `654f51f78ca113f0ae547c74284067ac1130bc2d` at merge base `654f51f`; PR: `801130eb38737c4ef5611c44c7c530b547b4848f` at `801130e`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 20 min 49 s · raw samples: `result.json in the pairrun-results artifact`
</details>
