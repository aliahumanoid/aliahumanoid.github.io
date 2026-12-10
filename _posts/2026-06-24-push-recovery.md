---
title: "Push recovery"
date: 2026-06-24
date_precision: day
kind: simulation
evidence: simulation
summary: "0.4 m/s shoves with motors capped at the torque limits chosen at design time; at the ceiling about 2 % of the time at worst."
description: "Simulation, not hardware. 0.4 m/s shoves with motors capped at the torque limits chosen at design time; at the ceiling about 2 % of the time at worst."
shown: simulation
links:
  - text: "X thread ↗"
    url: "https://x.com/AliaHumanoid/status/2069704199118479395"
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
card:
  date_precision: month
---
## What we tested {#tested}

Whether the walking policy takes shoves and stays up with every motor capped at the torque limit chosen at design time, in simulation.

We loaded the robot to its full 25 kg (legs plus upper-body mass), capped every motor at the torque limit chosen at design time and made the legs collide with each other instead of passing through. Then we retrained it.

The style still comes from motion tracking of one reference walk. Staying inside the limits comes from the caps and the retrain, not from a style reward.

## Conditions {#conditions}

Setup
: Simulation, not hardware

Mass
: 25 kg, legs plus upper-body mass

Motors
: Every motor capped at the torque limit chosen at design time; policy retrained with the caps

Legs
: Collide with each other instead of passing through

Shoves
: 0.4 m/s

Joints reported
: Every right-leg joint

Method
: Motion tracking of one reference walk, BeyondMimic-style

Framework
: Open-source mjlab
{: .conditions}

## What we measured {#measured}

<div class="table-frame table-wrap" tabindex="0" role="region" aria-labelledby="measured-cap">
<table>
<caption id="measured-cap">Right-leg joint torque and speed against each motor’s limits · Simulation, 25 kg, every motor capped, 0.4 m/s shoves unless noted</caption>
<thead>
<tr><th scope="col">Quantity</th><th scope="col">Result</th></tr>
</thead>
<tbody>
<tr><th scope="row">Torque at the limit during recovery from a shove, worst joint</th><td>About 2 % of the time; never staying there</td></tr>
<tr><th scope="row">Torque in nominal walking, without shoves</th><td><span class="tv">[TO VERIFY: nominal-walking torque margin against the caps]</span></td></tr>
<tr><th scope="row">Ankle joint speed</th><td>A few brief spikes above rated speed, in unloaded swing</td></tr>
</tbody>
</table>
</div>

Torque is clamped at each motor's limit in the model, so it never goes above it; the first row gives the time spent at the limit.
{: .table-note}

## What did not work, limits {#limits}

- Still in simulation: a checkpoint before the hardware test.
- Hip roll, the hip's axial rotation, direct-drive at 7 N·m, is still the tightest joint.
- A few brief ankle speed spikes above rated speed remain in unloaded swing, with no load on the joint.
- One shove size, 0.4 m/s, and the right-leg joints only.
{: .limits}
