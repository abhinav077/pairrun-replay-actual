<!-- pairrun -->
## pairrun · ✅ 21 passed

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | +1% (+7 ms) (−1% … +2%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | +2% (+4 ms) (−1% … +4%) | 10.0% |
| ✅ | budget-months | TTFB | −4% (±0 ms) (−14% … +8%) | 22.4% |
| ✅ | budget-months | Main-thread CPU | −1% (−6 ms) (−1% … ±0%) | 5.0% |
| ✅ | budget-months | Server CPU | +2% (+1 ms) (−3% … +7%) | 10.0% |
| ✅ | budget-months | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | +1% (+5 ms) (−1% … +2%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | +1% (+2 ms) (−2% … +4%) | 10.0% |
| ✅ | all-accounts | TTFB | +3% (±0 ms) (−10% … +22%) | 32.8% |
| ✅ | all-accounts | Main-thread CPU | ±0% (−4 ms) (−1% … ±0%) | 5.0% |
| ✅ | all-accounts | Server CPU | +2% (+1 ms) (−3% … +7%) | 10.0% |
| ✅ | all-accounts | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | −1% (−5 ms) (−2% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | +1% (+2 ms) (−2% … +4%) | 10.0% |
| ✅ | reports | TTFB | −2% (±0 ms) (−21% … +19%) | 30.8% |
| ✅ | reports | Main-thread CPU | +1% (+6 ms) (−1% … +2%) | 5.0% |
| ✅ | reports | Server CPU | −3% (−2 ms) (−6% … +3%) | 10.0% |
| ✅ | reports | Requests in all | 94, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/loot-core/src/shared/dashboard.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `584c1ea2207d91a703bdf3de6c6354ca6be74fe1` at merge base `584c1ea`; PR: `315009d92c90d773064509b35e1c279bbc7ad0ce` at `315009d`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 37 s · raw samples: `result.json in the pairrun-results artifact`
</details>
