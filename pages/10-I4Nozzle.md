# I4 · Pick the right nozzle

[← Ironing](06-I3Ironing.md) · [Contents](../README.md) · [Calibrate and tune →](07-E1Tuning.md)

![Pick the right nozzle](../images/10-I4Nozzle.png)

<details>
<summary><b>Text version</b> (searchable, copy-friendly)</summary>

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

</details>

---

[← Ironing](06-I3Ironing.md) · [Contents](../README.md) · [Calibrate and tune →](07-E1Tuning.md)
