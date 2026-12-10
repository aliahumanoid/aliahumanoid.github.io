---
title: "Phase 0 public release"
date: 2025-10-31
date_precision: day
kind: release
evidence: document
summary: "STL files, firmware, host software, controller board."
description: "STL files, firmware, host software, controller board."
shown: none
links:
  - text: "Release notes (PUBLIC_UPDATES) ↗"
    url: "https://github.com/aliahumanoid/alia-humanoid-core/blob/main/PUBLIC_UPDATES.md"
  - text: "Repository README ↗"
    url: "https://github.com/aliahumanoid/alia-humanoid-core"
  - text: "All updates →"
    url: "/updates/"
corrections: []
backfilled: "November 2026"
section: updates
sheet: Update entry
---
## What we tested {#tested}

The initial public release: design files, code and documentation for the right ankle prototype and the lower leg.

- 19 STL files: the right ankle (6 parts), the right lower leg (4 parts: upper and lower structural frame, encoder board cover, power board cover) and 9 common parts (motor mounts, pulleys, encoder mounts, cable management).
- Joint controller firmware: real-time control, automatic joint mapping, PID loops, safety limits.
- A separate firmware for the joint encoders: angle readout.
- Host software: web interface, serial protocol, trajectory control, joint configuration.
- The joint controller board, first revision: manufacturing files and the schematic and layout source.
- A README with images and a 16 s ankle motion demo, a gallery, contributing guidelines and a phased licensing roadmap.

How it was checked, as far as the public record goes: the public log's entry dated 20 October 2025 records 0 linter errors on the firmware, with hardware tests of the firmware changes still pending at that date. The repository carried an automated firmware build check on GitHub; at release it failed on the joint controller build targets (see the limits).

## Conditions {#conditions}

Release
: 31 October 2025, initial public release

Phase
: Phase 0

Scope
: Right ankle prototype and right lower leg

Mechanical parts
: STL meshes only; no STEP files, no mechanical CAD source

Licences
: Software: MIT. Hardware: CC BY-NC-ND 4.0

Status at release
: Right ankle prototype functional; left ankle and foot in development
{: .conditions}

## What we measured {#measured}

This release carries no new measurement: the release notes of 31 October 2025 list files and software, not test results.

## What did not work, limits {#limits}

- Right side only. The left ankle and the foot were in development; the foot folders held placeholders, no parts.
- Mechanical parts as STL meshes only, under CC BY-NC-ND 4.0: print for personal, educational or research use; no commercial use, no derivatives.
- At release, adaptive joint mapping and calibration adjustment were still in progress, real-time trajectory control was still being refined, and the CAN command protocol between the host and the joint controller was still under development.
- The automated firmware build check failed on the joint controller build targets at release. It was fixed the next day, 1 November 2025.
- In December 2025 the separate encoder firmware was retired; since then the joint controller reads the encoders directly.
{: .limits}
