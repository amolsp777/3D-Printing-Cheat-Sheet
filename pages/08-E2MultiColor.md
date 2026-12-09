# E2 · Multi-colour, less purge

[← Calibrate and tune](07-E1Tuning.md) · [Contents](../README.md) · [Strong parts & tricks →](09-E3Strength.md)

![Multi-colour, less purge](../images/08-E2MultiColor.png)

<details>
<summary><b>Text version</b> (searchable, copy-friendly)</summary>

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

</details>

---

[← Calibrate and tune](07-E1Tuning.md) · [Contents](../README.md) · [Strong parts & tricks →](09-E3Strength.md)
