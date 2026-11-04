---
title: "Hip roll on its own bench"
date: 2026-08-01 # month only (date_precision: month); the day just keeps the approved row order
date_precision: month
last_modified_at: 2026-11-03 # the day this entry was written on the site (feed updated, sitemap lastmod); set to the go-live day at go-live
kind: bench
evidence: hardware
joints: ["Hip"]
summary: "A ±6° segment of the simulated walking trajectory tracked at 0.28° rms with the motor's internal loop. Separate single-motor bench, free shaft. Best run, after timing and learning-control correction."
description: "A ±6° segment of the simulated walking trajectory tracked at 0.28° rms with the motor's internal loop. Separate single-motor bench, free shaft. Best run, after timing and learning-control correction."
conditions: "Separate single-motor bench, free shaft"
shown: hardware
links:
  - text: "Repository README ↗"
    url: "https://github.com/aliahumanoid/alia-humanoid-core"
  - text: "Full status →"
    url: "/status/"
  - text: "All updates →"
    url: "/updates/"
corrections: []
backfilled: true
section: updates
sheet: Update entry
card_order: 2
---
## What we tested {#tested}

The hip's axial roll, its one direct-drive axis, on a separate single-motor bench with a free shaft.

We checked reference persistence across power cycles, ran sweeps, and tracked a ±6° segment of the simulated walking trajectory. The trajectory comes from our walking simulation; the run itself is on hardware.

## Conditions {#conditions}

Setup
: Separate single-motor bench, free shaft

Axis
: Hip axial roll, direct-drive, one motor

Reference
: A ±6° segment of the simulated walking trajectory

Control
: The motor's internal loop

Run
: Best run, after timing and learning-control correction
{: .conditions}

## What we measured {#measured}

<div class="table-frame table-wrap" tabindex="0" role="region" aria-labelledby="measured-cap">
<table>
<caption id="measured-cap">rms tracking error · Separate single-motor bench, free shaft, motor’s internal loop</caption>
<thead>
<tr><th scope="col">Reference</th><th scope="col">Run</th><th scope="col" class="num">rms tracking error (°)</th></tr>
</thead>
<tbody>
<tr><th scope="row">±6° segment of the simulated walking trajectory</th><td>Best run, after timing and learning-control correction</td><td class="num">0.28</td></tr>
</tbody>
</table>
</div>

Simulated trajectory, tracked on hardware.
{: .table-note}

## What did not work, limits {#limits}

- One motor on its own bench with a free shaft: not in the hip, no load. The roll motor was mounted in the hip and run with the two tendon axes in September 2026.
- The number is the best run, with timing and learning-control correction applied.
- The bench runs used firmware changes that are not in the July 2026 release, and host-side timing and learned-correction tooling that is not public.
{: .limits}
