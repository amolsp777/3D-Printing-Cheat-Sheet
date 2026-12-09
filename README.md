<h1 align="center">3D Printing Cheat Sheet</h1>
<p align="center"><b>Beginner → Intermediate → Expert</b><br>Illustrated, printable cheat sheets for <b>any FDM printer</b> and slicer (Cura, PrusaSlicer, OrcaSlicer / Bambu Studio).</p>

<p align="center">
  <a href="#-quick-find">Quick find</a> ·
  <a href="#-pages">Pages</a> ·
  <a href="#-download-and-print">Download and print</a> ·
  <a href="#-repo-layout">Repo layout</a>
</p>

<p align="center"><a href="images/00-Index.png"><img src="images/00-Index.png" width="440" alt="Contents page of the cheat sheet"></a></p>

> Values are **starting points**. Always check your spool label and your slicer's profile for your printer.

## 🔎 Quick find

| I want to… / My problem | Go to |
|---|---|
| I'm brand new, where do I start? | [B1](pages/01-B1Basics.md) |
| My first layer won't stick | [B2](pages/02-B2FirstPrint.md) |
| Stringing, warping, gaps, spaghetti | [B3](pages/03-B3Fixes.md) |
| Supports are hard to remove / leave scars | [I1](pages/04-I1Supports.md) |
| PETG brim is welded to my part | [I2](pages/05-I2Brims.md) |
| I want glass-smooth flat tops | [I3](pages/06-I3Ironing.md) |
| Dial in a new spool (temp, flow, pressure advance…) | [E1](pages/07-E1Tuning.md) |
| Multi-colour wastes too much filament / big prime tower | [E2](pages/08-E2MultiColor.md) |
| My parts break / I need stronger parts | [E3](pages/09-E3Strength.md) |

## 📖 Pages

### Beginner
New to 3D printing: how it works, your first print, quick fixes.

<table><tr><td align="center" width="33%"><a href="pages/01-B1Basics.md"><img src="images/01-B1Basics.png" width="250" alt="How 3D printing works"></a><br><a href="pages/01-B1Basics.md"><b>B1 · How 3D printing works</b></a></td><td align="center" width="33%"><a href="pages/02-B2FirstPrint.md"><img src="images/02-B2FirstPrint.png" width="250" alt="Your first print"></a><br><a href="pages/02-B2FirstPrint.md"><b>B2 · Your first print</b></a></td><td align="center" width="33%"><a href="pages/03-B3Fixes.md"><img src="images/03-B3Fixes.png" width="250" alt="Fix common problems"></a><br><a href="pages/03-B3Fixes.md"><b>B3 · Fix common problems</b></a></td></tr></table>

### Intermediate
Cleaner prints: supports that peel off, brims that come off, ironing.

<table><tr><td align="center" width="33%"><a href="pages/04-I1Supports.md"><img src="images/04-I1Supports.png" width="250" alt="Supports that peel off"></a><br><a href="pages/04-I1Supports.md"><b>I1 · Supports that peel off</b></a></td><td align="center" width="33%"><a href="pages/05-I2Brims.md"><img src="images/05-I2Brims.png" width="250" alt="Brims that come off"></a><br><a href="pages/05-I2Brims.md"><b>I2 · Brims that come off</b></a></td><td align="center" width="33%"><a href="pages/06-I3Ironing.md"><img src="images/06-I3Ironing.png" width="250" alt="Ironing"></a><br><a href="pages/06-I3Ironing.md"><b>I3 · Ironing</b></a></td></tr></table>

### Expert
Tuning, multi-colour with less waste, strong parts.

<table><tr><td align="center" width="33%"><a href="pages/07-E1Tuning.md"><img src="images/07-E1Tuning.png" width="250" alt="Calibrate and tune"></a><br><a href="pages/07-E1Tuning.md"><b>E1 · Calibrate and tune</b></a></td><td align="center" width="33%"><a href="pages/08-E2MultiColor.md"><img src="images/08-E2MultiColor.png" width="250" alt="Multi-colour, less purge"></a><br><a href="pages/08-E2MultiColor.md"><b>E2 · Multi-colour, less purge</b></a></td><td align="center" width="33%"><a href="pages/09-E3Strength.md"><img src="images/09-E3Strength.png" width="250" alt="Strong parts & tricks"></a><br><a href="pages/09-E3Strength.md"><b>E3 · Strong parts & tricks</b></a></td></tr></table>

## 📥 Download and print

- **One file, all pages:** [`html/index.html`](html/index.html): download and open in a browser; the contents links work, and it prints one topic per page on Legal paper (8.5 × 14 in). On Letter, choose "Fit to page".
- **Images:** every page as a high-resolution PNG in [`images/`](images), handy on a phone next to the printer.
- **Plain text:** [`3D-Printing-Cheat-Sheet.md`](3D-Printing-Cheat-Sheet.md), all pages as one searchable Markdown file.

## 📁 Repo layout

```
README.md                     ← you are here
pages/                        ← one Markdown page per topic (picture + text)
images/                       ← PNG of every page
html/index.html               ← all pages in one printable file
3D-Printing-Cheat-Sheet.md    ← everything as one Markdown file
canvas-source/                ← source of the editable design canvas
CHANGELOG.md
```

## 📝 Updating

The pages are generated from an editable design canvas (source in [`canvas-source/`](canvas-source)). After changing the canvas, re-export the images, pages, HTML and Markdown together so everything stays in sync, and add a line to the [changelog](CHANGELOG.md).

## Related

- **Flashforge AD5X** printer-specific cheat sheet (private repo): [amolsp777/ad5x-print-cheat-sheet](https://github.com/amolsp777/ad5x-print-cheat-sheet)
