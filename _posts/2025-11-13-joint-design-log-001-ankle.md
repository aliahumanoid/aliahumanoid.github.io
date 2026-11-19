---
title: "Joint Design Log #001: the ankle"
date: 2025-11-13
date_precision: day
kind: joint-log
evidence: hardware
joints: ["Ankle"]
summary: "Ankle, 2 DOF. Design range −50° to +25° plantar/dorsiflexion, ±25° inversion/eversion; single-controller baseline."
description: "Ankle, 2 DOF. Design range −50° to +25° plantar/dorsiflexion, ±25° inversion/eversion; single-controller baseline."
conditions: "single-controller baseline"
shown: hardware
image:
  slot: ankle_still
  path: /assets/media/ankle_still-800.webp
  alt: "The right ankle prototype, two axes, photographed on a cutting mat with its antagonistic tendons."
youtube: "1Z9GlTnYEFs"
links:
  - text: "Watch on YouTube ↗"
    url: "https://www.youtube.com/watch?v=1Z9GlTnYEFs"
corrections: []
backfilled: true
section: updates
entry_page: true
sheet: Update entry
card_order: 5
card:
  title: "Ankle, 2 DOF."
  summary: "Design range −50° to +25° plantar/dorsiflexion, ±25° inversion/eversion; single-controller baseline. Control loop bench-validated to 625 Hz (July 2026 release). Joint Design Log #001, Nov 2025."
  show_date: false
---
## What we tested {#tested}

Joint Design Log #001 documents the lower leg assembly, with a focus on the ankle joint. The ankle has two axes: plantar/dorsiflexion and inversion/eversion. Four motors in antagonistic pairs pull tendons, so that the motors fit inside the volume of a human-scale leg.

The video covers why we use tendons, the volume limits of the ankle, the range of motion, the motor pairs, mechanical advantage and torque output, variable impedance control, and a concept for an outer anatomical shell. The README of that time shows the right ankle prototype in a 2-DOF motion test.

## Conditions {#conditions}

Joint
: Right ankle prototype, 2 DOF, on the lower leg assembly

Axes
: Plantar/dorsiflexion and inversion/eversion, controlled at the same time (for the combined-axis error, see the limits)

Actuation
: Four motors in two antagonistic pairs, pulling tendons

Transmission
: A planetary gearbox on each motor, then a tendon pulley stage <span class="tv">[TO VERIFY: as-built reduction ratio]</span>

Sensing
: Magnetic encoders measuring the joint angles, read through a separate encoder board at that time

Control
: Cascade PID, inner loop on motor position, outer loop on joint position; auto joint mapping with linear equations

Host link
: Host application with a web interface, over a serial link

Structure
: 3D-printed PA12 nylon, pin-and-bushing joints, UHMWPE tendons

Size
: 60 mm ankle diameter, 110–120 mm calf diameter, design envelope

Setup
: Bench motion test, as shown in the README of that time; the load is not stated in the public record
{: .conditions}

## What we measured {#measured}

<div class="table-frame table-wrap" tabindex="0" role="region" aria-labelledby="measured-cap">
<table>
<caption id="measured-cap">Range of motion per axis, as specified with the log (design ranges, not measured on the bench) · right ankle prototype · November 2025</caption>
<thead>
<tr><th scope="col">Axis</th><th scope="col" class="num">Specified range (°)</th></tr>
</thead>
<tbody>
<tr><th scope="row">Plantar/dorsiflexion</th><td class="num">−50 to +25</td></tr>
<tr><th scope="row">Inversion/eversion</th><td class="num">±25</td></tr>
</tbody>
</table>
</div>

Listed as validated in the README at that time: auto joint mapping with linear equations, and control of both axes at the same time.
{: .table-note}

Later, in April 2026, the README listed the ankle as validated as a single-controller baseline. In the July 2026 release, the control loop was bench-validated to 625 Hz on the ankle.

## What did not work, limits {#limits}

- In the public ankle specification of December 2025, a month after this log, the test results read: single-axis range of motion smooth; ±8° error when both axes move together, with PID tuning still to do; tendon pre-tension set by hand, and inconsistent.
- At that date, adaptive joint mapping and calibration adjustment were still in progress, and real-time trajectory control was still being refined.
- The CAN command protocol between the host and the joint controller was still under development.
- This log covers the ankle and the lower leg only. The knee came in the next log. Nothing here is walking.
- The outer anatomical shell in the video is a future concept, not part of the prototype.
- The roadmap section of the video, from 5:15, is out of date. The current licence path is in the repository.
- As of November 2026, the mechanical parts are published as STL files only; STEP files and mechanical CAD sources are validation-gated, with no fixed date.
{: .limits}
