<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | reports | TTFB | 2 ms | 2 ms | +5% (±0 ms) (−13% … +34%) | Inconclusive |

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | −1% (−9 ms) (−3% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | −1% (−2 ms) (−4% … +2%) | 10.0% |
| ✅ | budget-months | TTFB | +8% (±0 ms) (−5% … +28%) | 28.8% |
| ✅ | budget-months | Main-thread CPU | ±0% (−6 ms) (−1% … ±0%) | 5.0% |
| ✅ | budget-months | Server CPU | +1% (+1 ms) (−6% … +8%) | 10.5% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | +1% (+4 ms) (−1% … +4%) | 10.0% |
| ✅ | all-accounts | TTFB | −5% (±0 ms) (−17% … +3%) | 19.0% |
| ✅ | all-accounts | Main-thread CPU | −1% (−17 ms) (−3% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | +1% (+1 ms) (−5% … +6%) | 10.0% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | reports | CLS | −0.001 (−0.001 … ±0.000) | 0.020 |
| ✅ | reports | FCP | −1% (−3 ms) (−2% … +2%) | 10.0% |
| ✅ | reports | Main-thread CPU | ±0% (−3 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Server CPU | −2% (−1 ms) (−8% … +5%) | 12.9% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `736c4a061dc21c48bd29cd064afaa14c9ad681f4` at merge base `736c4a0`; PR: `ab28529b2dd65f64a7caab46e3d263712fcbaa0c` at `ab28529`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 21 min 2 s · raw samples: `result.json in the pairrun-results artifact`
</details>
