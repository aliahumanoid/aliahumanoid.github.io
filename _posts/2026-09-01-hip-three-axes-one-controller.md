---
title: "Hip, three axes on one controller"
date: 2026-09-01 # month only (date_precision: month); the day just keeps the approved row order
date_precision: month
last_modified_at: 2026-11-03 # the day this entry was written on the site (feed updated, sitemap lastmod); set to the go-live day at go-live
kind: bench
evidence: hardware
joints: ["Hip"]
summary: "The two tendon axes and the roll run together. Our first runs; results from later runs, on 31 October 2026, came with Joint Design Log #003."
description: "The two tendon axes and the roll run together. Our first runs; results from later runs, on 31 October 2026, came with Joint Design Log #003."
shown: hardware
links:
  - text: "Joint Design Log #003: the hip →"
    url: "/updates/2026/11/joint-design-log-003-hip/"
  - text: "Repository README ↗"
    url: "https://github.com/aliahumanoid/alia-humanoid-core"
  - text: "Known safety limitations ↗"
    url: "https://github.com/aliahumanoid/alia-humanoid-core/blob/main/SAFETY_LIMITATIONS.md"
  - text: "Full status →"
    url: "/status/"
  - text: "All updates →"
    url: "/updates/"
corrections: []
backfilled: true
section: updates
entry_page: true
sheet: Update entry
card_order: 3
---
## What we tested {#tested}

The two tendon axes and the roll run together.

The hip's roll motor is mounted. Its two tendon-driven axes, flexion/extension and abduction/adduction, and the direct-drive roll run on one joint controller: five motors. These are our first 3-DOF runs on the bench.

## Conditions {#conditions}

Setup
: Bench

Axes
: Flexion/extension and abduction/adduction, tendon-driven; axial roll, direct-drive

Motors
: Five, on one joint controller

Runs
: First runs
{: .conditions}

## What we measured {#measured}

- We published no numbers from these first runs. Results from later runs, on 31 October 2026, came with [Joint Design Log #003]({% post_url 2026-11-09-joint-design-log-003-hip %}) in November 2026.
- 3-DOF tracking on the bench was still in progress in October 2026.

## What did not work, limits {#limits}

- First runs only, not a validation of the three axes together.
- One joint on a bench, before mounting in the right leg: not walking.
- Found later, October 2026: the July 2026 firmware release has a sign error in the hip's outer position loop (the correction pushes away from the target), fixed in our development tree. Do not run the hip tendon axes in closed loop with that release. See [Known safety limitations](https://github.com/aliahumanoid/alia-humanoid-core/blob/main/SAFETY_LIMITATIONS.md) for the other known limits.
{: .limits}
