# csGauge

A true-to-size measuring gauge and caliper that runs in a web browser.

<img src="brand/screens.png" alt="csGauge on a phone: the gauge, the calibration screen and the caliper" width="720">

csGauge is an example of a small, single-file web app: plain HTML, CSS and JavaScript, with no build step, framework or account. It started as two photos of a 14-size metal measuring gauge.

## What it does

- **Inch gauge:** a stepped shape with all 16 eighths from 1/8" to 2". Flip it, rotate it, drag it, or tap a size to see where it is. The Original button switches to a life-size copy of the 14-size metal gauge
- **Metric gauge:** its own stepped-mountain shape, with 14 sizes in millimetres: 3, 4, 5, 6, 7, 10, then every 5 up to 50
- **Caliper:** lay something flat on the screen and drag a line to each edge. Reads in inches (to the nearest 1/16") or millimetres
- **Calibrate:** match an outline to any wallet card, a LEGO brick, a ruler or a coin, or just type in your screen size
- **Share:** the small QR icon at the top right shows a QR code for the page's current address. It's drawn on the device, so it works offline

## How it stays accurate

A web page can't ask how large a screen physically is: a CSS "inch" is only 96 CSS pixels, whatever that measures in real life. So you calibrate once per screen, against something with a known size:

| Object | Size used |
| --- | --- |
| Any bank-card-sized card (ID-1): bank, licence, gift, points | 53.98 mm, short side |
| LEGO 2×4 brick | 31.8 mm, long side |
| Toonie | 28.00 mm |
| Loonie | 26.50 mm |
| Canadian quarter | 23.88 mm |

With nothing to hold, you can type in the screen's advertised diagonal instead. The app compares it with the screen's size in CSS pixels. Advertised sizes are rounded, so this is less exact: on a 6.1" phone, a 2" reading could be off by about 1/64".

The result is stored as hardware pixels per inch, then divided by `devicePixelRatio` when drawing, so browser zoom cancels out. Pinch zoom can't be cancelled that way, so the app warns you instead.

Matching the card to within 0.25 mm puts a 2" reading within about 0.01".

## Printable gauge

[`print/`](print) has all three gauges, each as front and back 600 dpi images, a one-page PDF and a DXF cutting outline:

| | PDF | DXF outline |
| --- | --- | --- |
| Inch, stepped | [stepped-inch-gauge-actual-size.pdf](print/stepped-inch-gauge-actual-size.pdf) | [stepped-inch-gauge-outline.dxf](print/stepped-inch-gauge-outline.dxf), in inches |
| Inch, original | [measuring-gauge-actual-size.pdf](print/measuring-gauge-actual-size.pdf) | [measuring-gauge-outline.dxf](print/measuring-gauge-outline.dxf), in inches |
| Metric | [metric-gauge-actual-size.pdf](print/metric-gauge-actual-size.pdf) | [metric-gauge-outline.dxf](print/metric-gauge-outline.dxf), in millimetres |

Print PDFs at 100% with "Fit to page" off, then check the printed scale with a ruler. DXF lines are the finished size, so allow for the width of the cut.

## Limits

This is an early prototype. Look straight down at the screen, since the thickness of the glass can shift what you see. Don't rely on it where a mistake would be costly. Recalibrate if you change the display's resolution or scaling, or move to another monitor.

## Privacy

Your calibration is saved in your own browser. There are no accounts, cookies or tracking, and nothing you measure is sent anywhere.

## Running it yourself

Everything needed to run is in `index.html`. Download it and open it in a browser. The other files make it installable and let it work offline when it is hosted on a website.

## Licence

[MIT](LICENSE). The Space Grotesk font is included under the [SIL Open Font License 1.1](licenses/SpaceGrotesk-OFL.txt).

---

A **cs**Technologies project. Happy to help, any time. [cstevens.ca](https://www.cstevens.ca)
