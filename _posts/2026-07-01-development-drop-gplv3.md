---
title: "Development drop; software moves to GPLv3"
date: 2026-07-01 # month only (date_precision: month); the day just keeps the approved row order
date_precision: month
last_modified_at: 2026-11-03 # the day this entry was written on the site (feed updated, sitemap lastmod); set to the go-live day at go-live
kind: release
evidence: document
summary: "Firmware and host software: GNU GPLv3 from the July 2026 release; earlier snapshots were MIT and stay MIT. Protocol specifications: MIT."
description: "Firmware and host software: GNU GPLv3 from the July 2026 release; earlier snapshots were MIT and stay MIT. Protocol specifications: MIT."
shown: none
links:
  - text: "Release notes (PUBLIC_UPDATES) ↗"
    url: "https://github.com/aliahumanoid/alia-humanoid-core/blob/main/PUBLIC_UPDATES.md"
  - text: "Licence notice ↗"
    url: "https://github.com/aliahumanoid/alia-humanoid-core/blob/main/LICENSE-NOTICE.md"
  - text: "Read the note →"
    url: "/notes/deterministic-boot-offset-reconstruction.html"
  - text: "Known safety limitations ↗"
    url: "https://github.com/aliahumanoid/alia-humanoid-core/blob/main/SAFETY_LIMITATIONS.md"
  - text: "All updates →"
    url: "/updates/"
corrections: []
backfilled: true
section: updates
sheet: Update entry
---
## What we tested {#tested}

A curated release from our private working tree, published in July 2026. What it contains:

- Firmware: control-loop rate hardening, bench-validated to 625 Hz on the ankle; joint-map fine-capture and 2D-grid improvements; a saved-offset warm-boot fast path, so warm boots skip the full recalibration when the saved offsets are still valid; a gait-aware redesign of the divergence and stall safety guards, behind a runtime mode switch; logging on the control core with no dynamic memory allocation in the hot path.
- Host software: a feed-forward channel in the impedance stream, sent as a torque term (on tendon joints, see the limits); one-shot CAN commands verified by their echo, with paced salvos; configuration and protocol changes matching the firmware.
- Documentation: the CAN system architecture and CAN diagnostics guides, updated.

The same release moved firmware and host software from MIT to GNU GPLv3. Our reason, as published: copyleft keeps the code open for replicators and researchers while requiring derivatives to share their source.

How it was checked, as published: the control-loop rate, on the ankle bench. The release notes give no bench result for the other items.

## Conditions {#conditions}

Release
: July 2026, curated from the private working tree

Firmware and host software
: GNU GPLv3 from this release. Earlier snapshots were MIT and stay MIT: that grant is irrevocable for anyone who obtained them

Protocol specifications
: MIT, so third-party tools can integrate without copyleft obligations

Hardware
: Licensing unchanged: CC BY-NC-ND 4.0, opening in phases

Repository scope
: The replication core: firmware, protocols, base host operation, hardware documentation and results
{: .conditions}

## What we measured {#measured}

- Control-loop rate: bench-validated to 625 Hz on the ankle.
- No other measurement is in the release notes.

## What did not work, limits {#limits}

- The boot-time offset reconstruction of the technical note published on 18 July 2026 is not in this release: its firmware implementation stays in our private development tree.
- Advanced lab tooling (calibration campaigns, learning-control experiments, gait tooling) is developed privately and is not in this release.
- The gait-aware safety guards ship in the legacy mode, which keeps the previous behaviour; bench validation gates any active use.
- Found later, October 2026, on the hip (the ankle and knee configurations are the same case): on the tendon-driven joints, the feed-forward term of the impedance stream changes tendon tension, not joint torque. Only the small mismatch between the two motor-to-joint maps reaches the joint. Do not rely on it for gravity compensation on those joints.
- Found later, October 2026: this release's firmware has a sign error in the hip's outer position loop (the correction pushes away from the target), fixed in our development tree. Do not run the hip tendon axes in closed loop with it. See [Known safety limitations](https://github.com/aliahumanoid/alia-humanoid-core/blob/main/SAFETY_LIMITATIONS.md) for the other known limits.
{: .limits}
