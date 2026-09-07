# Syntecho — AI visual guidelines

Tool: **Higgsfield** · model `nano_banana_pro` · 2k

These are the templates the banners on this page were actually generated with. Fill the [BRACKETED] variables, keep every hex code and every composition clause — the negative-space instruction is what makes the plate usable behind type.

## Palette to name in every prompt

- `#0D0B1A` — ink
- `#7C3AED` — violet
- `#7122A3` — royal
- `#D28AFF` — orchid
- `#0CD8D8` — cyan
- `#0DB1B1` — teal

## Rules

- Always name the hex codes. "Purple and blue" drifts; #7C3AED and #0CD8D8 do not.
- Always reserve the negative space explicitly, with a percentage and a side. Say what must NOT be there (no highlights, no shards, no detail) — models honour prohibitions better than requests.
- Always end with the no-text clause. Generated lettering is never on-brand and cannot be corrected.
- People: state "EYES ARE WIDE OPEN, both pupils sharp, gaze into the lens". Half-closed eyes are the single most common failure.
- Ask for "skin texture natural and unretouched, pores visible, no plastic smoothing" or the result reads as stock AI.
- Never let the subject and the text area overlap — that is what the composition clause buys you. Add the scrim afterwards in code, not in the prompt.
- Ratio follows placement, not the other way round: 16:9 leaderboard, 1:1 feed, 4:5 portrait feed, 9:16 story.

## Advertising visual

**When:** The default. A branded environment or scene with a hard-reserved type area — leaderboards, feed squares, link previews.

**Ratios:** 16:9 · 1:1 · 4:5

**Variables:** [SCENE] [SUBJECT] [SIDE] [PERCENT] [CAMPAIGN]

```text
Ultra-premium [CAMPAIGN] advertising background photograph. [SCENE] shot with a wide cinematic lens, with [SUBJECT] as the architectural focus. Volumetric haze fills the air. Lighting is strictly a brand duotone: deep violet #7C3AED and orchid #D28AFF light on the primary forms, met by cool cyan #0CD8D8 and teal #0DB1B1 edge light raking across the surfaces. The ambient base tone is near-black indigo #0D0B1A. IMPORTANT COMPOSITION: the entire [SIDE] [PERCENT] of the frame is intentionally empty negative space — smooth graduated darkness, deep indigo falling into black, no detail, no highlights there — reserved for headline typography. The subject sits entirely in the opposite portion and must not intrude into that area. Crisp, high-detail, sharp focus, subtle anamorphic bloom, fine film grain. Shot on a 35mm cinema prime, f/2.8, deep contrast, editorial commercial quality. Absolutely NO text, NO letters, NO numbers, NO logos, NO watermarks, NO UI overlays anywhere in the image.
```

## Person / talent

**When:** Client-facing portraits — consulting, careers, testimonial and team creative.

**Ratios:** 1:1 · 4:5 · 9:16

**Variables:** [SUBJECT] [WARDROBE] [SETTING] [SIDE]

```text
Premium corporate advertising portrait photograph. [SUBJECT], wearing [WARDROBE], stands three-quarter turned toward the camera in [SETTING]. Their EYES ARE WIDE OPEN, clearly visible, both pupils sharp and catching a small specular highlight, gaze directed straight into the lens with calm authority. Relaxed, self-assured micro-smile. Lighting is a strict brand duotone: a soft violet #7C3AED key light from camera left shaping the face, and a hard cyan #0CD8D8 rim light along the opposite shoulder and jawline, with faint orchid #D28AFF fill. The background is a deep near-black indigo #0D0B1A surface with heavily defocused bokeh in violet and cyan, no recognisable objects. IMPORTANT COMPOSITION: the subject occupies the [SIDE] half of the frame; the opposite half is clean, smooth, empty dark negative space with a gentle violet-to-black gradient — reserved for headline typography. Nothing must overlap that area, not the body, not a shadow, not any highlight. Skin texture natural and unretouched, pores visible, no plastic smoothing. Shot on an 85mm portrait lens, f/2.0, sharp focus on the eyes, fine film grain, editorial commercial quality. Absolutely NO text, NO letters, NO logos, NO watermarks anywhere.
```

## Product / hero

**When:** Software as a physical object — dashboards, platform pages, product launches.

**Ratios:** 4:5 · 16:9 · 1:1

**Variables:** [PRODUCT] [COUNT] [EDGE] [PERCENT]

```text
High-end product hero advertising photograph of [PRODUCT]. [COUNT] sleek, frameless, floating glass display panels hover in a dark studio void, arranged in gentle overlapping depth. Each panel shows abstract, unreadable, purely graphical data visualisation: smooth violet #7C3AED and orchid #D28AFF area gradients, thin cyan #0CD8D8 and teal #0DB1B1 line traces, soft glowing nodes and connective threads — pure shapes only, no readable text, no numbers, no labels. The panels have razor-thin luminous edges and cast soft violet and cyan glows into the surrounding haze. Background is an infinite near-black indigo #0D0B1A gradient with a faint cyan floor reflection. IMPORTANT COMPOSITION: the panel cluster occupies the opposite portion of the frame; the [EDGE] [PERCENT] is clean empty negative space — smooth deep indigo fading to black, no reflections, no detail — reserved for headline and call-to-action typography. Nothing intrudes into that area. Studio lighting, ultra-sharp product focus, subtle volumetric haze, delicate lens bloom, fine grain, editorial commercial quality. Absolutely NO text, NO letters, NO numbers, NO logos, NO watermarks.
```

## Abstract brand form

**When:** Campaign key visuals and story backgrounds. Echoes the geometry of the Syntecho mark without reproducing the logo.

**Ratios:** 9:16 · 1:1 · 16:9 · 4:5

**Variables:** [FORM] [PLACEMENT] [EDGE] [PERCENT]

```text
Abstract premium brand advertising visual. A sculptural low-poly formation of sharp, faceted crystalline shards and thin angular polygonal planes — [FORM] — floats [PLACEMENT], compact and complete, nothing cropped by a straight edge. The facets are translucent amethyst glass and brushed dark metal, lit in a strict brand duotone: royal purple #7122A3 and violet #7C3AED in the core, orchid #D28AFF on the leading edges, brilliant cyan #0CD8D8 and teal #0DB1B1 on the trailing shards. Fine luminous filaments connect the fragments. Background is a deep near-black indigo #0D0B1A radial gradient with soft violet atmospheric haze and a sparse scattering of tiny cyan light motes. IMPORTANT COMPOSITION: the [EDGE] [PERCENT] of the frame is clean, smooth, completely empty negative space — an uninterrupted dark indigo gradient with no shards, no filaments, no hard edges, no seams, no bright highlights — reserved for headline typography. The transition from sculpture to empty space must be a soft atmospheric falloff, never an abrupt straight boundary. Ultra-sharp CGI-realistic render, ray-traced refraction, volumetric light, delicate bloom, fine grain, editorial commercial quality. Absolutely NO text, NO letters, NO numbers, NO logos, NO watermarks.
```
