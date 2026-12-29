# E1 · Calibrate and tune

[← Pick the right nozzle](10-I4Nozzle.md) · [Contents](../README.md) · [Multi-colour, less purge →](08-E2MultiColor.md)

![Calibrate and tune](../images/07-E1Tuning.png)

<details>
<summary><b>Text version</b> (searchable, copy-friendly)</summary>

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

</details>

---

[← Pick the right nozzle](10-I4Nozzle.md) · [Contents](../README.md) · [Multi-colour, less purge →](08-E2MultiColor.md)
