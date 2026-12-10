---
title: "Joint Design Log #003: the hip"
date: 2026-11-09
date_precision: day
kind: joint-log
evidence: hardware
joints: ["Hip"]
summary: "Hip, 3 DOF, 5 motors on one controller: two tendon-driven axes and a direct-drive roll. On the bench, hanging free: one cycle of our simulated walk replayed at half speed on all three axes, about 0.25° average tracking error on flexion and 0.1° on the roll."
description: "Hip, 3 DOF, 5 motors on one controller: two tendon-driven axes and a direct-drive roll. On the bench, hanging free: one cycle of our simulated walk replayed at half speed on all three axes, about 0.25° average tracking error on flexion and 0.1° on the roll."
conditions: "Bench, hanging free, no ground contact"
shown: hardware
image:
  slot: hip_jl3_45
  path: /assets/media/hip_jl3_45-800.webp
  share: /assets/media/hip_jl3-share.jpg
  share_alt: "Thumbnail of Joint Design Log #003: the right hip prototype hanging from its bench frame, with the title Hip · 3 DOF."
  alt: "The right hip prototype on the bench, hanging free from its frame with the thigh mount mid-swing: still frame from Joint Design Log #003."
youtube: "a9sh70xy4z0"
links:
  - text: "Watch on YouTube ↗"
    url: "https://www.youtube.com/watch?v=a9sh70xy4z0"
  - text: "Release notes (PUBLIC_UPDATES) ↗"
    url: "https://github.com/aliahumanoid/alia-humanoid-core/blob/main/PUBLIC_UPDATES.md"
  - text: "X post, 9 November 2026 ↗"
    url: "https://x.com/AliaHumanoid/status/2119707647737819585"
  - text: "Repository README ↗"
    url: "https://github.com/aliahumanoid/alia-humanoid-core"
  - text: "Known safety limitations ↗"
    url: "https://github.com/aliahumanoid/alia-humanoid-core/blob/main/SAFETY_LIMITATIONS.md"
  - text: "Full status →"
    url: "/status/"
  - text: "All updates →"
    url: "/updates/"
corrections: []
backfilled: "November 2026"
section: updates
entry_page: true
sheet: Update entry
card_order: 0
card:
  title: "Hip, 3 DOF."
  summary: "Two tendon-driven axes and a direct-drive roll, 5 motors on one controller. Hanging free on the bench: one cycle of our simulated walk replayed at half speed on all three axes, about 0.25° average tracking error on flexion and 0.1° on the roll. Joint Design Log #003, Nov 2026."
  show_date: false
---
## What we tested {#tested}

Joint Design Log #003 documents the hip. It has three degrees of freedom through one rotation centre, and it fits inside real human proportions: from the pelvis down to just past mid-thigh.

It is the first hybrid joint in the project. Flexion/extension and abduction/adduction are tendon-driven, with antagonistic motor pairs, like the ankle and the knee. The axial roll is driven directly by one motor with an integrated planetary reduction, with its axis through the rotation centre. Five motors in total, two drive principles, one controller.

On the bench, with the hip hanging free, we ran two motions:

- One cycle of our simulated walk, the hip's part of it, replayed on all three axes at half speed: 10 cycles in a row. The walk was learned in simulation in June 2026 by imitating a reference gait.
- A simpler, synthetic gait-like cycle at full speed, one cycle every 1.1 seconds, on the two tendon axes, with the roll held still: 27 cycles in a row.

The video also covers the kinematics and layout, the hybrid actuation and the control architecture. Before this log: the two tendon axes at full speed in [August 2026]({% post_url 2026-08-27-hip-bench-full-speed %}), and our [first three-axis runs]({% post_url 2026-09-01-hip-three-axes-one-controller %}) in September 2026.

## Conditions {#conditions}

Joint
: Right hip prototype, 3 DOF, all axes through one rotation centre

Axes
: Flexion/extension and abduction/adduction, tendon-driven with antagonistic motor pairs; axial rotation (roll), direct-drive

Motors
: Five, on one joint controller

Sensing
: A magnetic encoder at each tendon-driven axis, reading the joint angle independent of tendon stretch

Control
: The host streams position and stiffness targets; the joint controller runs the cascaded control loops and the safety layer. The roll runs its own position loop inside the motor, with the joint controller supervising safety on top

Safety layer
: Hard limits, motion guards and an emergency stop that cuts motor power, all below the host

Design range
: Flexion/extension −45° to +110°; abduction/adduction ±40° used, ±60° at the stops; axial rotation ±90°

Setup
: Bench, hanging free, no ground contact; runs of 31 October 2026
{: .conditions}

## What we measured {#measured}

<div class="table-frame table-wrap" tabindex="0" role="region" aria-labelledby="measured-cap">
<table>
<caption id="measured-cap">Average tracking error (rms over 4 takes), as published · right hip, bench, hanging free · 31 October 2026</caption>
<thead>
<tr><th scope="col">Motion</th><th scope="col" class="num">Cycles</th><th scope="col" class="num">Flexion (°)</th><th scope="col" class="num">Abduction (°)</th><th scope="col" class="num">Roll (°)</th></tr>
</thead>
<tbody>
<tr><th scope="row">Simulated walk cycle, all three axes, half speed</th><td class="num">10</td><td class="num">about 0.25</td><td class="num">not reported</td><td class="num">about 0.1</td></tr>
<tr><th scope="row">Synthetic gait-like cycle, full speed, 1.1 seconds per cycle</th><td class="num">27</td><td class="num">about 0.6</td><td class="num">about 0.15</td><td class="num">held still</td></tr>
</tbody>
</table>
</div>

The log does not report abduction at half speed. At full speed the roll was held still. The roll angle comes from the motor's own encoder, not from a sensor at the joint.
{: .table-note}

- At the end of a replayed walk, with the hip hanging free on the bench, the tendon pairs held position for 10 minutes.

## What did not work, limits {#limits}

- On the same day the joint was stopped twice without our asking: once by its own safety layer, between takes, and once by our bench monitor, during a run. Both, as far as we can tell, were set off by the host computer, not by the joint's hardware.
- The full-speed run used a synthetic cycle, not the simulated walk, and the roll was held still in it.
- The simulated walk is replayed as a fixed trajectory: no policy runs on the hardware.
- The ranges under Conditions are design ranges, not ranges measured on the bench.
- Found in October 2026: the July 2026 firmware release has a sign error in the hip's outer position loop (the correction pushes away from the target), fixed in our development tree. Do not run the hip tendon axes in closed loop with that release. See [Known safety limitations](https://github.com/aliahumanoid/alia-humanoid-core/blob/main/SAFETY_LIMITATIONS.md).
- One joint on a bench, hanging free, with no ground contact: not the full right leg, and not walking.
{: .limits}
