---
title: "Hip, two tendon axes at natural walking speed"
date: 2026-08-27
date_precision: day
kind: bench
evidence: hardware
joints: ["Hip (right)"]
summary: "A synthetic gait-like reference (flexion and abduction sines in quadrature, 1.1 s cycle) for 27 cycles: 2.95° / 1.37° rms tracking error with one learned feed-forward correction from a previous run; 6.0° / 2.0° rms uncorrected. Bench, free swing, no external load. Repeatable run to run."
description: "A synthetic gait-like reference (flexion and abduction sines in quadrature, 1.1 s cycle) for 27 cycles: 2.95° / 1.37° rms tracking error with one learned feed-forward correction from a previous run; 6.0° / 2.0° rms uncorrected. Bench, free swing, no external load. Repeatable run to run."
numbers:
  - "2.95° / 1.37° rms tracking error with one learned feed-forward correction from a previous run"
  - "6.0° / 2.0° rms uncorrected"
conditions: "Bench, free swing, no external load"
shown: hardware
speed: '<span class="tv">[speed TO VERIFY]</span>'
image:
  slot: hip_poster_45
  path: /assets/media/hip_poster_45-800.webp
  alt: "The right hip prototype on the bench: tendon pulley and thigh mount, still frame from the August 2026 clip."
clip:
  slot: hip_poster_169
  describe: 'What you see: the right hip on the bench, its two tendon-driven axes moving through the synthetic gait-like cycle, free swing with no external load, <span class="tv">[speed TO VERIFY]</span>.'
youtube:
links:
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
sheet: Update entry
card_order: 1
entry_page: true
---
## What we tested {#tested}

Flexion and abduction of the right hip, its two tendon-driven axes, driven together by a synthetic gait-like reference: two sines in quadrature with a 1.1 s cycle.

One run without correction. One run of 27 cycles with one learned feed-forward correction from a previous run. <span class="tv">[TO VERIFY run count]</span>

## Conditions {#conditions}

Setup
: Bench, free swing, no external load

Axes
: Two tendon-driven axes of the right hip

Reference
: Synthetic gait-like reference: flexion and abduction sines in quadrature

Cycle
: 1.1 s, natural walking speed

Correction
: Uncorrected run: none. Corrected run: one learned feed-forward correction from a previous run

Repeatability
: Repeatable run to run

Video speed
: <span class="tv">[speed TO VERIFY]</span>
{: .conditions}

## What we measured {#measured}

<div class="table-frame table-wrap" tabindex="0" role="region" aria-labelledby="measured-cap">
<table>
<caption id="measured-cap">rms tracking error per axis · Bench, free swing, no external load · <span class="tv">[TO VERIFY axis names]</span></caption>
<thead>
<tr><th scope="col">Run</th><th scope="col" class="num">Flexion, rms tracking error (°)</th><th scope="col" class="num">Abduction, rms tracking error (°)</th></tr>
</thead>
<tbody>
<tr><th scope="row">Uncorrected</th><td class="num">6.0</td><td class="num">2.0</td></tr>
<tr><th scope="row">With one learned feed-forward correction from a previous run, 27 cycles</th><td class="num">2.95</td><td class="num">1.37</td></tr>
</tbody>
</table>
</div>

Repeatable run to run.
{: .table-note}

## What did not work, limits {#limits}

- Most of the abduction error is a repeatable overshoot at direction reversals.
- One joint on a bench in free swing: no body weight, no ground contact, not walking.
{: .limits}
