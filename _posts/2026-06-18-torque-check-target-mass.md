---
title: "Torque check at the target mass"
date: 2026-06-18
date_precision: day
kind: simulation
evidence: simulation
summary: "25 kg, about 0.63 m/s: every right-leg joint stays inside the motor limits chosen at design time except the hip roll, which rides its limit. Cost of transport about 0.34."
description: "Simulation, not hardware. 25 kg, about 0.63 m/s: every right-leg joint stays inside the motor limits chosen at design time except the hip roll, which rides its limit. Cost of transport about 0.34."
conditions: "25 kg, about 0.63 m/s"
shown: simulation
links:
  - text: "X thread ↗"
    url: "https://x.com/AliaHumanoid/status/2067606323181613295"
  - text: "Full status →"
    url: "/status/"
  - text: "All updates →"
    url: "/updates/"
corrections: []
backfilled: "November 2026"
section: updates
entry_page: true
sheet: Update entry
card_order: 2
card:
  date_precision: month
---
## What we tested {#tested}

Whether the walking gait stays inside the torque limits of the motors we chose, at the robot's full 25 kg target mass. In simulation only.

We sized the actuators from the literature at design time. We loaded the model to 25 kg and retrained it with random pushes and disturbances, so it stays up. Then we checked every right-leg joint across the full stride against the motor limits.

## Conditions {#conditions}

Setup
: Simulation, not hardware

Mass
: 25 kg

Mass model
: Visible legs and pelvis about 11.3 kg; the rest added as a point mass at the upper body's center of mass, above the pelvis

Speed
: about 0.63 m/s

Training
: Retrained with random pushes and disturbances

Check
: Every right-leg joint, full stride (0 to 100 %), against the motor limits chosen at design time

Framework
: Open-source mjlab
{: .conditions}

## What we measured {#measured}

<div class="table-frame table-wrap" tabindex="0" role="region" aria-labelledby="measured-cap">
<table>
<caption id="measured-cap">Joint torque against the motor limits chosen at design time, right leg, full stride · Simulation, 25 kg, about 0.63 m/s</caption>
<thead>
<tr><th scope="col">Quantity</th><th scope="col">Result</th></tr>
</thead>
<tbody>
<tr><th scope="row">Hip roll torque (axial rotation, direct-drive, limit 7 N·m)</th><td>Rides its limit right after the foot loads</td></tr>
<tr><th scope="row">Torque of every other right-leg joint</th><td>Inside its design-time motor limit; keeps margin</td></tr>
<tr><th scope="row">Cost of transport</th><td class="num">about 0.34</td></tr>
</tbody>
</table>
</div>

The simulation's force limits sat above the real motors: the table compares the torque the gait demands with the motor limits chosen at design time.
{: .table-note}

## What did not work, limits {#limits}

- Hip roll, the hip's axial (internal/external) rotation, direct-drive at 7 N·m, rides its limit. Right after the foot loads it resists the body twisting over the planted foot. At that date it was our known structural bottleneck; we said then that it needed a hardware fix.
- Under pushes the demand went above the motors: the policy commanded torque the hardware cannot give, and we measured the overshoot. The retrain with every motor capped at its limit was published on 24 June 2026: [Push recovery]({% post_url 2026-06-24-push-recovery %}).
- The upper body is one point mass above the pelvis.
- Right leg only.
- Simulation only: not tested on hardware.
{: .limits}
