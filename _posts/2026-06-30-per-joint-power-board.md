---
title: "Per-joint power board"
date: 2026-06-30 # month only (date_precision: month); the day just keeps the approved row order
date_precision: month
last_modified_at: 2026-11-03 # the day this entry was written on the site (feed updated, sitemap lastmod); set to the go-live day at go-live
kind: bench
evidence: hardware
summary: "On the bench: power rails, hot-swap switching, health telemetry and closed-loop control of one motor at low current, 0.08° steady-state error after a 5° step. High-current limits not yet exercised. Known issue: the motor rail can sag when the board is touched or its gate node is contaminated."
description: "On the bench: power rails, hot-swap switching, health telemetry and closed-loop control of one motor at low current, 0.08° steady-state error after a 5° step. High-current limits not yet exercised. Known issue: the motor rail can sag when the board is touched or its gate node is contaminated."
shown: hardware
links:
  - text: "Power board: known issues ↗"
    url: "https://github.com/aliahumanoid/alia-humanoid-core/blob/main/hardware/electronics/joint_controller_board/rev_d_power/README.md"
  - text: "Bench validation report ↗"
    url: "https://github.com/aliahumanoid/alia-humanoid-core/blob/main/hardware/electronics/joint_controller_board/rev_d_power/BENCH_VALIDATION_REPORT.md"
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
card_order: 6
---
## What we tested {#tested}

The first assembled per-joint power board, end to end on the bench. The board takes the 24 V supply, switches it to the joint's motors through a hot-swap protection stage, and makes the 5 V rail for the joint's logic board.

We brought it up in steps, each graded pass or fail: continuity, a current-limited smoke test, the rails at 24 V, the motor output with no load, the health telemetry to the host, a motor as an idle load, a manual fault injection, closed-loop control of a real motor, and the firmware's safety limit.

The motor was one direct-drive motor on a bench. Its position came from the motor's internal encoder.

## Conditions {#conditions}

Setup
: Bench, first assembled board

Supply
: 24 V input; the smoke test ran at 5 V through a series resistor

Motor
: One direct-drive motor, position from the motor's internal encoder

Current
: Low: the motor test did not reach the board's current limit

Control
: Closed-loop impedance control, firmware safety limits on
{: .conditions}

## What we measured {#measured}

<div class="table-frame table-wrap" tabindex="0" role="region" aria-labelledby="measured-cap">
<table>
<caption id="measured-cap">Closed-loop step on one direct-drive motor · Bench, low current, motor’s internal encoder</caption>
<thead>
<tr><th scope="col">Test</th><th scope="col" class="num">Commanded (°)</th><th scope="col" class="num">Reached (°)</th><th scope="col" class="num">Steady-state error (°)</th><th scope="col" class="num">Control loop, average (microseconds)</th><th scope="col" class="num">CAN errors</th></tr>
</thead>
<tbody>
<tr><th scope="row">Step from 0°</th><td class="num">+5</td><td class="num">+4.92</td><td class="num">0.08</td><td class="num">~350</td><td class="num">0</td></tr>
</tbody>
</table>
</div>

Control-loop budget: 2000 µs. All graded bring-up phases passed.
{: .table-note}

At 24 V input the 5 V rail measured 5.0 V. With no load, the motor output soft-started to 24 V in under a few milliseconds. With the motor connected, its inrush at turn-on did not trip the fault timer. The power-good and fault lines had the polarity the firmware expected, so no polarity change was needed. We added a 100 ms blanking window after start-up in firmware, so that a one-off glitch on the fault line at boot is ignored. A command at the joint's hard limit was clamped to a slightly smaller safe range, with a warning and no fault or e-stop.

## What did not work, limits {#limits}

- Known issue: the motor rail can sag when the board is touched or its gate node is contaminated. This was found in August 2026, after this validation. The rail can also switch off completely while the board's power-good status stays on, so the board does not flag it and the motors can lose supply mid-motion.
- Handling: never touch the power board while it is powered. Clean the gate area with isopropyl alcohol after soldering and keep the board dry.
- Also found after the June validation: an upstream blade fuse cannot open against a current-limited 24 V converter, so a short on one branch collapses the whole 24 V rail. Per-branch protection is the electronic current limit on each board.
- Not tested in this validation: high current (22 A continuous / ~38 A peak) and the overcurrent latch-off on real hardware. Both need a battery or a stiff supply, an external fuse and a real load.
{: .limits}
