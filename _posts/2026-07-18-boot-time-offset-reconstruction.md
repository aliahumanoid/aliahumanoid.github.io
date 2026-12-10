---
title: "Boot-time offset reconstruction"
date: 2026-07-18
date_precision: day
kind: note
evidence: document
summary: "Motor references recovered after power loss without recalibration, fail-closed by design; bench evidence from a two-DOF ankle. Published as prior art."
description: "Motor references recovered after power loss without recalibration, fail-closed by design; bench evidence from a two-DOF ankle. Published as prior art."
shown: hardware
links:
  - text: "Read the note →"
    url: "/notes/deterministic-boot-offset-reconstruction.html"
corrections: []
backfilled: "November 2026"
section: updates
entry_page: true
sheet: Update entry
card_order: 7
---
## What we tested {#tested}

A technical note, published on 18 July 2026 as prior art, with an independent web-archive snapshot. It describes how an antagonistic tendon-driven joint can recover its motor references at boot, after power loss has reset the motors' multi-turn counters, without re-running the tensioning calibration at every boot.

In short: the motor's single-turn position and the joint-side absolute encoder both survive a power cycle, so a saved calibration anchor and a fresh boot measurement differ, ideally, by a whole number of motor turns. At boot, before measuring anything, the controller re-applies the tension state used when the anchor was captured, so the measurement does not depend on how the joint was shut down. It then reconstructs that number of turns and accepts it only when the residual is well inside the half-turn ambiguity window and the turn count is plausible; otherwise it falls back to the full recalibration. The method itself is in the note.

On the bench in July 2026 we tested it on a single ankle joint with two antagonistic DOFs: across clean shutdowns, emergency-stop shutdowns and power-loss events; after a ten-full-turn counter loss, with the joint hand-swept while unpowered; and in a genuinely ambiguous state after manual disturbance.

## Conditions {#conditions}

Setup
: Bench, July 2026

Joint
: A single ankle joint, two antagonistic DOFs

Shutdowns
: Clean shutdowns, emergency-stop shutdowns, power-loss events

Disturbance
: Joint hand-swept while unpowered (ten full turns of counter loss); manual disturbance (ambiguous case)

Ambiguity window
: ±18°

Compared with
: The full recalibration path
{: .conditions}

## What we measured {#measured}

<div class="table-frame table-wrap" tabindex="0" role="region" aria-labelledby="measured-cap">
<table>
<caption id="measured-cap">Time to restore the joint reference at boot · Bench, single ankle joint, two antagonistic DOFs, July 2026</caption>
<thead>
<tr><th scope="col">Boot path</th><th scope="col" class="num">Time to restore the reference (seconds)</th></tr>
</thead>
<tbody>
<tr><th scope="row">Offset reconstruction</th><td class="num">~1.3</td></tr>
<tr><th scope="row">Full recalibration</th><td class="num">~4.6</td></tr>
</tbody>
</table>
</div>

Residuals observed between 0.03° and 4.5°, against a ±18° ambiguity window, across clean shutdowns, emergency-stop shutdowns and power-loss events.
{: .table-note}

A ten-full-turn counter loss was recovered with the turn count reconstructed exactly. A genuinely ambiguous state (residual mid-window after manual disturbance) was rejected as designed: the boot fell back to the full recalibration without operator intervention.

## What did not work, limits {#limits}

- One joint on the bench: a single ankle with two antagonistic DOFs, July 2026. The note gives the range of residuals, not the number of boots behind it.
- Fail-closed by design: any ambiguity (residual near the half-turn boundary, implausible turn count, invalid sensor state) rejects into the full recalibration, the slower path. The method never guesses.
- It relies on two absolute references, the motor's single-turn encoder and a joint-side absolute encoder, on a saved anchor from one tensioned calibration, and on re-applying that calibration's tension state at boot, before measuring.
- Our firmware implementation is not public: it is part of our private development tree. The note states that the method, as described, is sufficient for an independent implementation.
{: .limits}
