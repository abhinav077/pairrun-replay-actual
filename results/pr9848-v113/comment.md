<!-- pairrun -->
## pairrun · ✅ 21 passed

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | +1% (+13 ms) (±0% … +3%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | +1% (+3 ms) (−2% … +4%) | 10.0% |
| ✅ | budget-months | TTFB | −3% (±0 ms) (−11% … +10%) | 26.9% |
| ✅ | budget-months | Main-thread CPU | ±0% (+2 ms) (±0% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | −3% (−2 ms) (−10% … ±0%) | 10.0% |
| ✅ | budget-months | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | −1% (−7 ms) (−2% … ±0%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | −1% (−3 ms) (−4% … +1%) | 10.0% |
| ✅ | all-accounts | TTFB | +3% (±0 ms) (−8% … +22%) | 23.2% |
| ✅ | all-accounts | Main-thread CPU | +1% (+9 ms) (±0% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | −4% (−2 ms) (−10% … +4%) | 13.0% |
| ✅ | all-accounts | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | +1% (+5 ms) (−1% … +2%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | +1% (+4 ms) (−2% … +4%) | 10.0% |
| ✅ | reports | TTFB | +2% (±0 ms) (−5% … +11%) | 12.7% |
| ✅ | reports | Main-thread CPU | −1% (−6 ms) (−2% … ±0%) | 5.0% |
| ✅ | reports | Server CPU | −4% (−2 ms) (−7% … +2%) | 11.8% |
| ✅ | reports | Requests in all | 94, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/desktop-client/src/components/mobile/accounts/AccountsPage.tsx`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `7360bafaaec4b5e44b45ffc1443ff5a2c1cfb9b0` at merge base `7360baf`; PR: `937e3906b8e320d3b148b4f8ac3329b4d3cfa9e0` at `937e390`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 55 s · raw samples: `result.json in the pairrun-results artifact`
</details>
