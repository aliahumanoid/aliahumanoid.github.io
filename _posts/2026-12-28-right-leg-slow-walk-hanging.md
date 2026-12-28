---
title: "Right leg, hanging: hip, knee and ankle through a slow human walk"
date: 2026-12-28
date_precision: day
kind: bench
evidence: hardware
joints: ["Hip", "Knee", "Ankle"]
summary: "The right leg, hanging from a stand with its foot off the ground, moves hip, knee and ankle together through a slow human walk, at the pace it was measured: 1 km/h."
description: "The right leg, hanging from a stand with its foot off the ground, moves hip, knee and ankle together through a slow human walk, at the pace it was measured: 1 km/h."
conditions: "Hanging from a stand, foot off the ground, no load"
shown: hardware
speed: 'real time'
image:
  slot: leg_walk_169
  path: /assets/media/leg_walk_169-800.webp
  share: /assets/media/leg_walk_169-share.jpg
  share_alt: "A humanoid right leg hangs from a stand with its foot off the ground; beside it a 3D model of the leg shows the commanded motion, three curves show commanded and measured angles, bars show how hard each motor pulls, and a line shows the power used."
  alt: "A humanoid right leg hangs from a stand with its foot off the ground; beside it a 3D model of the leg shows the commanded motion, three curves show commanded and measured angles, bars show how hard each motor pulls, and a line shows the power used."
youtube: "3JTPcOHOKEY"
links:
  - text: "Watch on YouTube ↗"
    url: "https://www.youtube.com/watch?v=3JTPcOHOKEY"
  - text: "X post, 28 December 2026 ↗"
    url: "https://x.com/AliaHumanoid/status/2137564261463310434"
  - text: "Walking data: Moreira et al., Scientific Data 2021 (CC0) ↗"
    url: "https://doi.org/10.1038/s41597-021-00881-3"
  - text: "Repository README ↗"
    url: "https://github.com/aliahumanoid/alia-humanoid-core"
  - text: "Known safety limitations ↗"
    url: "https://github.com/aliahumanoid/alia-humanoid-core/blob/main/SAFETY_LIMITATIONS.md"
  - text: "Full status →"
    url: "/status/"
  - text: "All updates →"
    url: "/updates/"
corrections: []
section: updates
entry_page: true
sheet: Update entry
card_order: -1
card:
  title: "Right leg, hanging: a slow walk."
---
## What we tested {#tested}

The hip, knee and ankle of our right leg move together through a slow human walk. The leg hangs from a stand and the foot is off the ground: it carries no weight, and this is not walking yet.

Each of the three joints is pulled by tendons. They move forward and back only. The motion is the average walk of 15 people at 1 km/h, a slow walk. They stepped to a metronome; the leg keeps the recorded pace, one stride every 4.3 seconds. The video is in real time. The 3D model shows the commanded motion.

The curves show each joint, commanded and measured. The bars show how hard each tendon motor pulls, in newtons: in blue the six that move the leg, in grey the four that keep it in line. The eleventh motor turns the thigh and has no tendon, so it has no bar. The last line is the power the whole leg uses, roughly 20 watts, most of it for the electronics even when nothing moves. We estimate pull and power from the motor currents; we have not measured them directly.

## Conditions {#conditions}

Leg
: Right leg prototype: hip, knee and ankle, 11 motors, one controller per joint, all three joints led by one computer

Motion
: Average walk of 15 people at 1 km/h, stepping to a metronome, seen from the side, played back at the recorded pace. The other axes of hip and ankle hold still

Range asked of the joints
: Hip −14° to +24°, knee 4° to 56°, ankle −17° to +15°

Setup
: Hanging from a stand, foot off the ground, no load; 27 December 2026
{: .conditions}

## What we measured {#measured}

<div class="table-frame table-wrap" tabindex="0" role="region" aria-labelledby="measured-cap">
<table class="fit">
<caption id="measured-cap">Distance between the angle asked and the angle measured at the joint · the two walks in the video, 27 December 2026</caption>
<thead>
<tr><th scope="col">Joint</th><th scope="col" class="num">Average, rms (°)</th><th scope="col" class="num">Largest (°)</th></tr>
</thead>
<tbody>
<tr><th scope="row">Hip, forward and back</th><td class="num">0.7</td><td class="num">1.6</td></tr>
<tr><th scope="row">Knee</th><td class="num">0.5</td><td class="num">2.8</td></tr>
<tr><th scope="row">Ankle, up and down</th><td class="num">1.8</td><td class="num">5.7</td></tr>
</tbody>
</table>
</div>

The ankle follows the command about 0.07 seconds late; we did not correct for it in these walks, and most of its distance comes from there.
{: .table-note}

## What did not work, limits {#limits}

- We keep the ankle under 15 degrees; the average walk reaches 19.
- The stand and the hip flex a few degrees, so the real leg swings a little less than its joints.
- The leg plays back a recorded motion: it does not react to anything around it.
- Hanging from a stand, foot off the ground: no body weight, no contact with the ground, not walking.
{: .limits}
