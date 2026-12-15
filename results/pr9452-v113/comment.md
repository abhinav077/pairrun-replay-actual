<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | all-accounts | TTFB | 2 ms | 2 ms | +5% (±0 ms) (−4% … +17%) | Inconclusive |

ℹ️ 2 pairs left out: the CPU speed check just before them was more than 20% off this run's usual speed, so the machine was busy with something else.

ℹ️ CLS in "all-accounts" rose with run order on base only (τ +0.53), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | ±0% (+1 ms) (−3% … +3%) | 10.0% |
| ✅ | budget-months | TTFB | ±0% (±0 ms) (−8% … +8%) | 12.2% |
| ✅ | budget-months | Main-thread CPU | ±0% (+3 ms) (−1% … +2%) | 5.0% |
| ✅ | budget-months | Server CPU | −2% (−1 ms) (−7% … +1%) | 10.0% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | −2% (−16 ms) (−3% … ±0%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | −2% (−5 ms) (−5% … +2%) | 10.0% |
| ✅ | all-accounts | Main-thread CPU | ±0% (−2 ms) (−2% … +2%) | 5.0% |
| ✅ | all-accounts | Server CPU | −3% (−1 ms) (−7% … +1%) | 10.0% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | −1% (−6 ms) (−3% … +2%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | −1% (−2 ms) (−3% … +3%) | 10.0% |
| ✅ | reports | TTFB | −1% (±0 ms) (−7% … +8%) | 19.4% |
| ✅ | reports | Main-thread CPU | −1% (−9 ms) (−4% … +2%) | 5.0% |
| ✅ | reports | Server CPU | −3% (−1 ms) (−10% … +1%) | 10.0% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/loot-core/src/server/transactions/import/qif2json.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `4f93b5db88c09fe2e7852a5165f862d46487779a` at merge base `4f93b5d`; PR: `884af567a27abff9bb53623a85356bdf80cb4062` at `884af56`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 17 min 49 s · raw samples: `result.json in the pairrun-results artifact`
</details>
