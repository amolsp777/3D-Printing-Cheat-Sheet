# 3D Printing Cheat Sheet (Beginner to Expert)

For any FDM printer and slicer. Values are starting points: check the spool label and your slicer profile.

## Contents

- **B1** [How 3D printing works](#b1-how-3d-printing-works)
- **B2** [Your first print](#b2-your-first-print)
- **B3** [Fix common problems](#b3-fix-common-problems)
- **I1** [Supports that peel off](#i1-supports-that-peel-off)
- **I2** [Brims that come off](#i2-brims-that-come-off)
- **I3** [Ironing](#i3-ironing)
- **I4** [Pick the right nozzle](#i4-pick-the-right-nozzle)
- **E1** [Calibrate and tune](#e1-calibrate-and-tune)
- **E2** [Multi-colour, less purge](#e2-multi-colour-less-purge)
- **E3** [Strong parts & tricks](#e3-strong-parts-tricks)

---

# B1 How 3D printing works

## Parts of a printer

## From file to print

1. Model

Download or design a 3D file (STL, 3MF, STEP).

2. Slice

The slicer cuts it into layers and adds supports.

3. G-code

A list of moves and temps the printer follows.

4. Print

The nozzle draws each layer on top of the last.

## Words you'll see

**Layer height**0.2 mm is standard; smaller = finer but slower.

**Walls / perimeters**Outer shell lines. 2–3 for most prints.

**Infill**Inside pattern. 15–20% for everyday parts.

**Supports**Temporary scaffolding under overhangs.

**Skirt · Brim · Raft**Primes the nozzle · holds edges · full base.

**Overhang**Part that sticks out; over ~45° needs support.

Golden rules for beginners

1. A clean, level bed and a good first layer solve most problems.

2. Change one setting at a time and write down what you changed.

3. Start from your slicer's profile for your printer and filament.

---

# B2 Your first print

## Before you press print

1

**Level the bed** with auto-levelling or the paper test.

2

**Clean the plate** with dish soap and water; don't touch it after.

3

**Dry filament** if it pops, hisses or strings.

4

**Pick the profile** for your printer, nozzle and filament.

5

**Print a small test** like a calibration cube or a flat square.

6

**Watch the first layer** and stop early if it doesn't stick.

7

**Let the plate cool** then flex it to pop the part off.

## Nozzle height (Z offset)

Auto-levelling printers set this for you; adjust in small steps (0.02 mm) while the first layer prints.

## Read your first layer side view of the lines

Too high

Lines don't touch, part pops off. Lower the nozzle.

Just right

Flat, even lines that just touch.

Too low

Rough, see-through, ridges. Raise the nozzle.

## Filament starter chart check the spool label first

| Filament | Nozzle | Bed | Fan | Enclosure | Notes |
| --- | --- | --- | --- | --- | --- |
| PLA | 190–220 °C | 50–60 °C | 100% | No | ★ Easiest: start here |
| PETG | 220–250 °C | 70–85 °C | 30–50% | No | Strong, strings a bit |
| TPU | 210–235 °C | 30–60 °C | 50–100% | No | Flexible: print slowly |
| ABS / ASA | 230–260 °C | 90–110 °C | 0–30% | Yes | Warps; fumes: ventilate |

## Tools to get started

Slicers

**Your printer maker's slicer**: already set up for your machine.

**OrcaSlicer · PrusaSlicer · Cura**: free, work with most printers.

Models

Free model sites such as **Printables**, **MakerWorld** and **Thingiverse**.

Check the comments and photos: they show what worked.

First tools

Flush cutters, a scraper and tweezers.

Glue stick, a deburring tool and a digital caliper.

Safe starter settings

Layer height **0.2 mm** (0.4 mm nozzle)

**2–3 walls**, **15–20% infill**

Supports: **auto**, only for overhangs over ~45°

Speed: your printer's default profile

Safety

Never leave a first print unattended.

Nozzle and bed are hot: let them cool before touching.

Ventilate for ABS / ASA; keep the printer off carpet and away from curtains.

---

# B3 Fix common problems

## Common problems and quick fixes

Not sticking

**Why:** Dirty plate, nozzle too high, bed too cool.

**Fix:** Wash plate, lower Z offset, +5 °C bed, brim.

Stringing

**Why:** Wet filament, too hot, low retraction.

**Fix:** Dry spool, −5 °C, more retraction, wipe on.

Warping

**Why:** Corners cool and shrink; drafts.

**Fix:** Brim, warmer bed, no drafts, enclosure for ABS.

Elephant foot

**Why:** First layer squished, bed hot.

**Fix:** Raise Z a little; elephant-foot compensation.

Gaps / weak walls

**Why:** Under-extrusion: clog, too fast, wet.

**Fix:** Slow down, check flow, cold pull, dry spool.

Layer shift

**Why:** Nozzle hit something; loose belt.

**Fix:** Z-hop on, tighten belts, avoid curled overhangs.

Spaghetti mess

**Why:** Part came loose mid-print.

**Fix:** Better adhesion, brim, supports where needed.

Nothing comes out

**Why:** Clog or grinding extruder.

**Fix:** Heat up, push by hand, cold pull, new nozzle.

Droopy overhangs

**Why:** Too steep, too hot, little cooling.

**Fix:** Supports over 45°, more fan, slower.

## When it fails tells you why

| Fails at… | Look at… |
| --- | --- |
| First layer | Adhesion: dirty plate, nozzle height, bed temperature. |
| Random point mid-print | Feeding: clog, tangled spool, wet filament, heat creep. |
| Same height every time | The model or slicer: an overhang, a bridge, a thin tip. |
| Near the top / small tips | Cooling: layers too fast, tips melt. Add a minimum layer time. |

Fix in this order

1. Clean plate and check the first layer

2. Dry the filament

3. Check temperature on the spool label

4. Only then change slicer settings

Next steps

Supports that peel clean → **Intermediate 1**

Brims that come off easily → **Intermediate 2**

Glass-smooth tops with ironing → **Intermediate 3**

---

# I1 Supports that peel off

## Pick the right support

Tree supports most prints

Curves, figures, arms. Touch only where needed; easiest to remove.

Grid supports flat areas

Big flat overhangs and ceilings. Stable but more scars.

Rotate first always try

A different orientation often needs no supports at all.

## The gap is everything bigger gap = easier peel, rougher underside

| Setting | PLA | PETG | Cura | PrusaSlicer | Orca / Bambu |
| --- | --- | --- | --- | --- | --- |
| Top Z gap | 0.15–0.2 mm | 0.2–0.25 mm | Support Top Distance | Top contact Z distance | Top Z distance |
| XY gap | 0.4–0.6 mm | 0.6–0.8 mm | Support X/Y Distance | XY separation | Support/object XY distance |
| Interface layers | 2 | 2–3 | Support Roof | Top interface layers | Top interface layers |
| Interface spacing | 0.2 mm | 0.3–0.5 mm | Roof Line Distance | Interface pattern spacing | Top interface spacing |
| When to support | keep default | keep default | Support Overhang Angle | Overhang threshold | Threshold angle |

## Removal tools

**Flush cutters**Snip tree trunks and tabs

**Needle-nose pliers**Grip and twist supports

**Deburring tool**Shave scars and brim edges

**Sandpaper**220 → 400 grit for marks

## Peel it cleanly

1

**Let it cool fully.** Warm plastic bends instead of snapping off.

2

**Start where supports are thinnest** and work toward the thick side.

3

**Twist, don't pull.** Pliers on the support, a gentle twist breaks the interface.

4

**Trees: snip the trunk** at the base with flush cutters, then peel the branches.

5

**Clean up** with a deburring tool, then sand 220 → 400 grit.

Smoother underside tricks

**Different interface material:** PLA interface under PETG (or PETG under PLA): they barely bond.

**Soluble supports** (PVA / BVOH) on multi-material printers.

**Support painting / blockers:** only where needed.

**Chamfer instead of overhang** when you design: 45° prints without supports.

---

# I2 Brims that come off

## Brim types

Full brim most grip

Tall, thin or small-footprint parts; warping plastics.

Brim ears (mouse ears) PETG ★

Only on corners that lift. Fast to remove, little cleanup.

Brim-object gap key setting

A tiny air gap so the brim snaps off instead of welding.

## Settings for a brim that comes off names differ by slicer

| Setting | PLA | PETG | Cura | PrusaSlicer | Orca / Bambu |
| --- | --- | --- | --- | --- | --- |
| Brim-object gap | 0.1–0.15 mm | 0.15–0.25 mm | Brim Distance | Brim separation gap | Brim-object gap |
| Brim width | 3–5 mm | 3–5 mm (or ears) | Brim Width | Brim width | Brim width |
| Brim type | Outer only | Ears / painted | Brim Only on Outside | Brim type | Brim type |
| Nozzle height | normal | +0.02–0.05 mm | printer menu | Z offset | Z offset |

## Side view: welded vs clean

Welded (no gap)

Brim and part fuse. You end up cutting and sanding.

Clean (with gap)

A tiny gap keeps them apart; bend and it pops off.

Clean up the edge

A deburring tool shaves any lip left behind.

Why PETG brims weld on

PETG is sticky when hot and bonds to itself very well.

**No gap** between brim and part → it fuses into one piece.

**Nozzle too low** squashes brim into the part's first layer.

**Removing it warm** makes it stretch instead of snap.

PETG brim fix

1

**Set a gap:** brim-object gap 0.15–0.25 mm.

2

**Use ears** or a narrower brim (3–5 mm).

3

**Lift the first layer** slightly for PETG (+0.02–0.05 mm).

4

**Cool completely** before removing.

5

**Run a deburring tool** along the edge, or snip with flush cutters.

Skirt, brim or raft?

**Skirt:** nothing to hold; just primes the nozzle. · **Brim:** tall/thin parts, sharp corners, ABS/ASA.

**Ears:** corners that lift; easiest cleanup. · **Raft:** rarely: uneven bed or tiny contact points; leaves a rough bottom.

---

# I3 Ironing

## Ironing: glass-smooth tops

Where to iron flat only

Flat tops you look at or touch. Not on domes or slopes.

How it works

After the top layer, the hot nozzle re-passes with very little flow.

How to check flashlight test

Raking light shows even sheen = good; lines or dull patches = tune.

## Settings to start with

| Setting | Start value | What it does |
| --- | --- | --- |
| Ironing type | **Topmost surface** (or all top surfaces) | Which tops get ironed |
| Flow | **10–15%** | Fills tiny gaps; too high = rough edges |
| Line spacing | **0.1 mm** | Smaller = smoother but slower |
| Speed | **15–30 mm/s** | Slow enough to melt, fast enough not to blob |
| Top layers | **5+** (prerequisite) | A solid, flat top to iron on |
| Top pattern | **Monotonic** | Even lines underneath |

## Before and after

Before

Visible top lines, slight ridges.

After

Smooth, even sheen; lines gone.

Where to find it

**Cura:** Top/Bottom → Enable Ironing

**PrusaSlicer:** Infill → Ironing (expert mode)

**Orca / Bambu:** Quality → Ironing

## Troubleshoot ironing

Lines / grooves

Flow too low or spacing too wide. +2–3% flow, spacing 0.1.

Rough, wavy, lumpy edges

Flow too high. Drop 2–3%, or add a small inset.

Blobs and scuffs

Too hot or wet filament (common on PETG). Slower, dry spool.

Best materials

**PLA:** best results.

**PETG:** works, but go slower and expect a little stringing.

**TPU:** skip it.

Ironing adds print time: use it only on tops you see.

Check it in 30 seconds

1. Shine a phone light across the top at a low angle.

2. Look for one even sheen, no lines or dull patches.

3. Run a fingertip across: it should feel smooth, not ridged.

---

# I4 Pick the right nozzle

## Bigger nozzle, wider and thicker lines

The same 1.2 mm tall wall takes 12 layers with a 0.2 mm nozzle, 6 with 0.4, 4 with 0.6 and 3 with 0.8.

- **0.2 mm** (finest): Miniatures, small text. Slow, and it clogs more easily.
- **0.4 mm** (start here): The best all-rounder. Slicer profiles are made for it.
- **0.6 mm** (stronger): Brackets and big props. Lines show a little more.
- **0.8 mm** (fastest): Large parts and thick walls. Fine detail goes soft.

## Settings for each size

Layer height is 25–75% of the nozzle. Start at half.

| Nozzle | Layer height | Start at | Line width | Flow at 100 mm/s | Best for |
| --- | --- | --- | --- | --- | --- |
| 0.2 mm | 0.05–0.15 mm | 0.10 mm | 0.21–0.25 mm | 2 mm³/s | Miniatures, jewellery, fine text |
| 0.25 mm | 0.06–0.19 mm | 0.12 mm | 0.26–0.31 mm | 4 mm³/s | Detail, with fewer clogs than 0.2 |
| 0.4 mm | 0.10–0.30 mm | 0.20 mm | 0.42–0.50 mm | 9 mm³/s | Everyday, threads, small holes |
| 0.6 mm | 0.15–0.45 mm | 0.30 mm | 0.63–0.75 mm | 21 mm³/s | Brackets, props, filled filaments |
| 0.8 mm | 0.20–0.60 mm | 0.40 mm | 0.84–1.00 mm | 37 mm³/s | Big prints, thick walls |
| 1.0 mm | 0.25–0.75 mm | 0.50 mm | 1.05–1.25 mm | 58 mm³/s | Vases; needs high-flow hotend |

## What you gain

- **Finer detail (small nozzle):** best for text, gaps and sharp corners. Thinnest wall in one test: 0.23 mm with a 0.2 nozzle, 0.28 mm with 0.25, 0.42 mm with 0.4 [2].
- **Smoother slopes:** use thinner layers. A smaller nozzle alone won't fix them [1].
- **Stronger parts (big nozzle):** wide lines bond better. Force that broke a test bridge: 28 N at 0.4 mm, 39 N at 0.6, 51 N at 0.8 [3].
- **Faster, to a point (big nozzle):** at 100 mm/s, a 0.4 mm nozzle needs about 9 mm³ of plastic a second, 0.6 needs 21 and 0.8 needs 37. A basic hotend melts about 12. Past the limit you get gaps [1].

## Match it to your filament

| Filament | Size | Nozzle metal | Why |
| --- | --- | --- | --- |
| PLA, PETG, ABS | Any size | Brass is fine | Match the size to the part |
| TPU | 0.4–0.6 mm | Brass is fine | Soft filament struggles through less than 0.3 mm |
| Carbon, glow, metal | 0.6 mm | Hardened steel | Wears brass fast; particles clog small nozzles |
| Wood | 0.6 mm | Hardened is safer | Some brands wear brass; it clogs small nozzles |

## After you swap

- Pick the new size in your slicer.
- Set the nozzle height again.
- Redo flow and pressure advance.
- Print a small test first.

## Going small (0.2–0.25)

- Dry the filament first.
- Slow down and use thinner layers.
- 0.2 mm takes 65–90% longer [2].

## Worn or not sure?

- Still uneven after cleaning and calibrating? Replace it.
- Read the size stamped on the nozzle. Measuring the plastic misleads: it swells.

## Sources

1. [Flashforge: how nozzle size affects your prints](https://www.flashforge.com/blogs/news/how-3d-printer-nozzle-size-affects-your-prints)
2. [LayerCraftLog: does a smaller nozzle mean better resolution?](https://layercraftlog.com/fdm-printing/does-a-smaller-nozzle-always-mean-better-resolution-in-3d-printing)
3. [MakerBuildIt: 0.4 vs 0.6 vs 0.8](https://makerbuildit.com/blogs/3d-printing/0-4-vs-0-6-vs-0-8-nozzle-which-3d-printer-nozzle-size-is-best)

Test results are from single printers, so yours will differ.

---

# E1 Calibrate and tune

## Calibration order: one spool, one test at a time

1. Temperature tower

Pick the band with clean bridges and least stringing.

2. Flow / extrusion multiplier

Smoothest top: no gaps, no ridges.

3. Pressure / linear advance

Sharp corners, even line width.

4. Retraction

Shortest length with no strings.

5. Max volumetric speed

Where walls break up = the hotend limit.

6. Input shaping / resonance

Removes ghosting so you can print faster.

## Typical ranges

| Setting | Direct drive | Bowden |
| --- | --- | --- |
| Retraction length | 0.4–1.0 mm | 3–6 mm |
| Retraction speed | 25–45 mm/s | 30–60 mm/s |
| Pressure / linear advance | 0.02–0.1 | 0.3–1.0 |
| Max volumetric speed (PLA) | 12–35 mm³/s (hotend dependent) | same |
| Flow ratio | 0.95–1.00 | 0.95–1.00 |

## Tools

Where to find the tests

**OrcaSlicer:** Calibration menu (all of the above).

**Cura:** "Calibration Shapes" plugin + manual tests.

**PrusaSlicer:** test models; Prusa printers have built-in wizards.

**Klipper:** SHAPER\_CALIBRATE / pressure\_advance. **Marlin:** M900 K (linear advance).

## My calibration log print and fill in

| Filament (brand, colour) | Nozzle °C | Flow | PA / K | Retract | Max flow | Date |
| --- | --- | --- | --- | --- | --- | --- |
| | | | | | | |
| | | | | | | |
| | | | | | | |
| | | | | | | |
| | | | | | | |

Order matters

Temperature first: everything else depends on it.

Flow before pressure advance.

Input shaping when the printer moves or changes.

Save it

Save each tuned brand + colour as its own filament profile.

Note the date and nozzle size.

Don't

Tune with wet filament.

Change two settings at once.

Copy someone else's numbers without testing.

---

# E2 Multi-colour, less purge

## What happens at every colour change single nozzle + filament changer (AMS, MMU, IFS, CFS…)

## 6 ways to cut purge and tower waste

1. Shrink the tower easy

Narrower width and smaller prime volume. Keep a brim so it stays up.

2. Flush into infill big saver

Purge becomes the inside of your part. Not for 100% infill or thin parts.

3. Purge into an object reuse

Add a coaster, pot or tag and set it as the flush target.

4. Order colours light → dark

Dark → light needs the most purge. Fewer dark-to-light changes = less waste.

5. Colour by layer no tower

Signs, coasters, maps: one change per height, no tower needed.

6. Fewer swaps per layer

Merge tiny colour details, keep accents on few layers.

## Key settings names vary by slicer

| Setting | What to know |
| --- | --- |
| Flush multiplier | Lower until colours bleed, then step back up (often 0.6–1.0) |
| Prime tower width / volume | Smaller saves filament; too small topples or under-primes |
| Flush into infill / support / object | Usually needs the prime tower on (small is fine) |
| Tower off | Possible on many printers; small zits or a thin line after swaps |

Biggest wins, in order

1. Design colours by layer when you can.

2. Flush into infill + a purge object.

3. Shrink the tower and tune the flush multiplier.

4. Multi-nozzle / tool-changer printers waste almost nothing.

Watch out

Purge objects come out in random colours.

Don't mix materials that don't bond (PLA + PETG) in one part.

Wet or soft TPU causes failed swaps: keep it out of the changer if the maker says so.

---

# E3 Strong parts & tricks

## Strength comes from design and orientation

Orientation: weak

Layer lines across the load: breaks easily.

Orientation: strong free strength

Print so layers run along the force.

Walls beat infill

Extra walls add more strength than extra infill.

## Engineering materials check the maker's datasheet

| Material | Strength | Softens at | Notes | Enclosure |
| --- | --- | --- | --- | --- |
| PLA / PLA+ | Stiff | ~55–60 °C | Easy; indoor parts | No |
| PETG | Tough | ~75–80 °C | Functional, outdoor | No |
| ASA / ABS | Tough | ~95–100 °C | Sun, heat; warps | Yes |
| PA / PA-CF | Very strong | ~100–150 °C+ | Very wet-sensitive; hardened nozzle for CF | Yes |
| PC | Very strong | ~110–120 °C | Hot nozzle; warps | Yes |
| TPU | Flexible | varies | Slow; direct drive best | No |

Advanced tricks

**Modifiers:** 100% infill or extra walls only around screw holes.

**Scarf seam / seam painting** to hide the seam.

**Annealing** (PLA, PETG, PA) adds heat resistance but parts shrink: test first.

**Fuzzy skin** for grip and to hide layer lines.

## Design for printing

Chamfer, don't ledge

45° slopes print without supports.

Teardrop holes

Sideways holes stay round and clean.

Heat-set inserts

Brass threads you can screw into again and again.

Variable layer height

Fine layers on curves, thick on straight walls.

Fit & tolerance

Press fit ~0.1 mm

Snug 0.15–0.2 mm

Sliding ~0.3 mm

Print-in-place ~0.4 mm

Stronger layers

Hotter nozzle (+5–10 °C)

Less fan for PETG / ABS

Thicker lines (0.45–0.5 mm)

Dry filament

Know the limits

FDM parts are weakest between layers.

Avoid thin vertical pegs under load.

Test a part before trusting it.
