---
title: "Walking gait, 12-DOF legs"
date: 2026-06-04
date_precision: day
kind: simulation
evidence: simulation
summary: "A policy trained by motion tracking, imitating one reference gait; exported as one ONNX policy and verified locally."
description: "Simulation, not hardware. A policy trained by motion tracking, imitating one reference gait; exported as one ONNX policy and verified locally."
shown: simulation
image:
  slot: sim_poster
  path: /assets/media/sim_poster-800.webp
  alt: "Simulation frame: the 12-DOF legs walking on a grid floor."
links:
  - text: "X thread, 4 June 2026 ↗"
    url: "https://x.com/AliaHumanoid/status/2062545958991265831"
  - text: "X post, 16 June 2026 ↗"
    url: "https://x.com/AliaHumanoid/status/2066784891488932006"
  - text: "Release notes (PUBLIC_UPDATES) ↗"
    url: "https://github.com/aliahumanoid/alia-humanoid-core/blob/main/PUBLIC_UPDATES.md"
  - text: "Full status →"
    url: "/status/"
  - text: "All updates →"
    url: "/updates/"
corrections: []
backfilled: true
section: updates
sheet: Update entry
card_order: 1
card:
  date_precision: month
---
## What we tested {#tested}

A walking gait for the 12-DOF legs, in physics simulation.

The policy was trained by motion-tracking reinforcement learning: it imitates one reference gait, BeyondMimic-style, on the open-source mjlab framework.

We exported it as one ONNX policy and ran it in a local viewer.

The update published on GitHub on 12 June 2026 adds a robustness pass: domain randomization on actuator gains, latency and mass properties.

## Conditions {#conditions}

Setup
: Simulation, not hardware

Model
: 12-DOF legs

Mass
: Below the 25 kg target mass; the full-mass retrain was published on 18 June 2026

Method
: Motion-tracking reinforcement learning, imitating one reference gait, BeyondMimic-style

Framework
: Open-source mjlab

Output
: One ONNX policy, run in a local viewer
{: .conditions}

## What we measured {#measured}

- One ONNX policy, verified in a local viewer.
- An observation-parity check between the training and the inference environments.
- On 16 June 2026, a side-by-side video: a policy trained with a hand-crafted reward next to one that imitates one reference motion. A qualitative comparison, with no metric.

<span class="tv">[TO VERIFY: gait metrics for this result; the June knee and foot-clearance figures are not reused]</span>

## What did not work, limits {#limits}

- Simulation only: this is not hardware walking.
- At this date the step to hardware was gated by missing hardware: foot sole design, control boards, batteries, onboard computer.
- The policy tracks a single reference walk, so its style comes from that one clip.
- Below the 25 kg target mass. The full-mass retrain was published on 18 June 2026.
- Torque was not capped at the motor limits: as we noted on 18 June 2026, the simulation's force limits sat above the real motors.
{: .limits}
