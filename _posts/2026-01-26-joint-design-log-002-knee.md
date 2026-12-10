---
title: "Joint Design Log #002: the knee"
date: 2026-01-26
date_precision: day
kind: joint-log
evidence: hardware
joints: ["Knee"]
summary: "Knee, 1 DOF. 0° to 100°, position control with one antagonistic tendon pair; single-controller baseline on the bench."
description: "Knee, 1 DOF. 0° to 100°, position control with one antagonistic tendon pair; single-controller baseline on the bench."
conditions: "single-controller baseline on the bench"
shown: hardware
image:
  slot: knee_jl2_45
  path: /assets/media/knee_jl2_45-800.webp
  alt: "The right knee prototype on the bench, hanging free with the knee flexed: still frame from Joint Design Log #002."
youtube: "4jU5Na2z-s8"
links:
  - text: "Watch on YouTube ↗"
    url: "https://www.youtube.com/watch?v=4jU5Na2z-s8"
corrections: []
backfilled: "November 2026"
section: updates
entry_page: true
sheet: Update entry
card_order: 4
card:
  title: "Knee, 1 DOF."
  summary: "0° to 100°, position control with one antagonistic tendon pair; single-controller baseline on the bench. Joint Design Log #002, Jan 2026."
  show_date: false
---
## What we tested {#tested}

Joint Design Log #002 documents the knee joint mechanics: a humanoid knee built inside real human proportions. It has one DOF, flexion and extension, with a 100° range of motion.

Two motors in an antagonistic pair, mounted on the thigh, pull tendons around a large pulley at the knee axis. A magnetic encoder measures the joint angle directly. The video covers the knee overview, the mechanical design, what works and the next steps.

## Conditions {#conditions}

Joint
: Right knee prototype, 1 DOF, flexion/extension

Zero
: 0° = leg fully extended, 100° = flexed

Actuation
: Two motors in an antagonistic pair, mounted on the thigh, pulling tendons around a large pulley at the knee axis

Sensing
: Magnetic encoder measuring the joint angle directly, read by the joint controller itself since December 2025

Control
: Position control, cascade PID: inner loop on motor position, outer loop on joint position

Commands
: Real-time trajectory control from the host over CAN

Calibration
: Zero position stored in flash, kept across power cycles

Setup
: Bench motion test, hanging free, as shown in the video; the load is not stated in the public record
{: .conditions}

## What we measured {#measured}

Validation status in the public knee specification of December 2025, the one public at the date of this log:

- Range of motion, 0° to 100°: achieved.
- Position control: functional.
- Tendon-driven actuation: validated.
- CAN communication: working.
- Trajectory movement from the host: operational at that time. It was later removed, see the limits.

The announcement and the video description of this log give no tracking-error or torque figure. Later, in April 2026, the README listed the knee as validated as a single-controller baseline.

## What did not work, limits {#limits}

- The trajectory streaming used in this log was removed from the firmware in March 2026; since then, movement uses impedance streaming from the host over CAN, at 50 Hz.
- At that date, adaptive joint mapping and calibration adjustment were still in progress, and real-time trajectory control was still being refined.
- The geometry of the knee pulley was still to be validated.
- One joint on its own: integration with the ankle for gait testing was still future work. Nothing here is walking.
{: .limits}
