# Photo shoot

The photos to take for the site. Each slot is declared in `src/content/photos.ts`: while it is
`null`, the section lays itself out without a picture. Once a photo is delivered, export it as
WebP (and AVIF) into `public/images/photos/` and fill in the entry.

## Direction

- The room as the moodboard describes it (p. 17): black floor, sprint track, walnut slats,
  warm-light wall lamps, travertine, column, the lit logo.
- Warm side light, hard shadows. No front flash, no clinical white.
- People moving rather than posing. No recognisable patient without written consent.
- No stock photos, no retouching that invents equipment.
- Shoot RAW, 24 MP or more; cropping happens in the edit.

## Slots on the site

| Slot                | Page                                       | Format                               | What we see                                                     | Delivered (Nov. 2026)               |
| ------------------- | ------------------------------------------ | ------------------------------------ | --------------------------------------------------------------- | ----------------------------------- |
| `trainingFloor`     | Home, "Une rééducation active"             | 4:3 landscape                        | The sprint track at floor level, the load area blurred behind.  | `training-track` (IMG_3371)         |
| `trainingFloorWide` | Le cabinet, under the training floor scene | 21:9 (cropped 16:9 and 4:3 on phone) | The whole training floor seen from the entrance, wall lamps on. | `training-floor-wide` (IMG_3372)    |
| `reception`         | Infos pratiques, "Venir au cabinet"        | 21:9 (cropped on phone)              | The reception desk under the gold logo.                         | `reception` (IMG_3966, bag cropped) |
| `guidedMachines`    | Préparation physique, services             | 4:5 portrait                         | The guided-load machines on the walnut wall.                    | `guided-machines` (IMG_2531)        |
| `freeWeights`       | Préparation physique, services             | 4:5 portrait                         | The rack, bench and bike by the window.                         | `free-weights` (IMG_2532)           |

Video loops (`videos` in `src/content/photos.ts`): silent H.264 MP4, 480 × 854, with a WebP poster.
They play only on screen, never with reduced motion, and have a pause button.

| Loop            | Page                     | Source   |
| --------------- | ------------------------ | -------- |
| `treatmentRoom` | Soins, passive treatment | IMG_2557 |
| `receptionWalk` | Le cabinet, "L’accueil"  | IMG_2834 |

Photos were exported at three widths in AVIF (quality 55) and WebP (quality 78); videos with
`ffmpeg -an -c:v libx264 -crf 26 -preset slow -movflags +faststart -vf scale=480:-2`.
Left out: shots with readable brand names on equipment (bumper plates, cardio machines), a robot
vacuum in the waiting area, and near-duplicates.

## Portraits

- Both physios, framed like the current portraits (4:5, head and shoulders), on a dark ground
  (night blue or the blurred walnut wall), warm light from one side.
- The same work outfit for both.
- One in-session shot per physio: during a session, hands at work, eyes on the patient.

## Later (pages to enrich)

- Hands in manual therapy (shoulder, knee), tight.
- Force sensors and video analysis: the screen and the movement in the same frame.
- Material details: cast-iron plate, travertine, wood slat, the "START" track.
- The practice's entrance and front, for the Infos pratiques page.
