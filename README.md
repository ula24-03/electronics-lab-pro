# Electronics Lab Pro — 3.2.0

A dependency-free, mobile-friendly educational circuit workbench. Create virtual circuits, connect pins, change component values, and inspect genuine calculated DC, transient and AC responses. Designed for Android + Termux and static hosting.

## Microcontroller Lab (2.0.0)

Open **ESP32 / Arduino Lab** in the analog workbench toolbar. Select the board and example, click Load example, then Start. Five runnable examples cover blink, button, PWM potentiometer, temperature/OLED and servo. Add up to eight virtual parts, assign signal pins, view the serial monitor, save locally or export JSON.

This is a bounded educational Arduino-like interpreter, not a C++ compiler or ESP32/AVR CPU emulator. Breadboard and wires visualize signal mapping only; no electrical co-simulation or physical pinout guarantee. DHT22, OLED/LCD and servo use virtual APIs (`simTemperature`, `simHumidity`, `oledPrint`, `servoWrite`); no I2C, Wi-Fi, libraries, interrupts, exact timing or full C++ semantics. The interpreter has simplified numeric and variable semantics, a 20 ms virtual tick, and selected virtual pins. The analog workbench remains independent. See `docs/mcu.md`.

## Quick start

Requires Node.js 20+ and npm. No external npm packages or API keys are required.

```sh
cd frontend
npm ci --offline
npm test
npm run build
npm run dev
```

Open `http://127.0.0.1:5173` while Termux is running. Demo → Run in DC mode: the 1 kΩ resistor displays 5 mA and 25 mW. Use the component palette, tap empty canvas, then choose Wire and tap two pins. Select / Move drags components; Pan moves the canvas. Save stores one project locally; JSON exports portable projects. Delete wires using the Wires panel. Labs opens the built-in examples. Select a signal before plotting or exporting results.

## Implemented features

- SVG circuit editor with snapping, pan, zoom, rotation, duplicate, delete, explicit pin connections, and undo/redo.
- Original nine component types: resistor, ideal voltage/current sources, ground, switch, capacitor, inductor, piecewise-linear diode and LED.
- DC modified nodal analysis with pivoted Gaussian elimination; capacitor open and inductor short in DC.
- Backward Euler transient response, zero initial capacitor voltage and inductor current, constant-source step input.
- Linear AC complex MNA using a real block matrix, logarithmic frequency sweep, magnitude (dBV referenced to 1 V) and phase.
- Per-element voltage, current, power, time-domain charts and CSV results. AC reports voltage magnitude and phase, not a general transfer-function ratio.
- 22 runnable example labs, two explicitly unavailable roadmap entries.
- Local save, validated JSON import/export, SVG export, partial Uzbek/English interface, light/dark theme.
- Service worker, web manifest, static GitHub Pages build. Offline support is implemented but has not been browser-verified in this environment.

## Split-pane workbench (1.1.0)

The interface is inspired by browser-based electronics IDEs, with an editable local sketch draft, a read-only live diagram JSON tab, a light circuit workspace, colored wires, and a calculated-output monitor. ESP32 board artwork is illustrative only; no firmware compilation, CPU/GPIO emulation, breadboard connectivity, or ESP32 serial output is implemented. Start runs the existing analog circuit analysis, not the sketch. The interface uses original artwork and does not include Wokwi code or assets.

## Architecture

`frontend/src/engine.mjs`: validated project schema, union-find netlist, numerical solvers. `labs.mjs`: sample circuits. `main.mjs`: SVG editor and controls. `scripts/`: local static server and build. No runtime dependencies and no backend required. The earlier React/TypeScript design was replaced by native JavaScript modules so that installation and build do not depend on package registry access.

## Tests

`npm test` runs 33 automated tests (23 analog and 10 MCU), including analytic DC/RC/RL/AC benchmarks, diode/LED models, invalid projects, and execution of all 18 available labs. `npm run build` copies the static files and checks JavaScript syntax and manifest JSON. See `docs/validation.md` for limitations and manual checks. A physical Android browser was not tested for this release.

## GitHub Pages

Push the source to a repository with default branch `main`. In repository Settings → Pages → Build and deployment, select **GitHub Actions**. Run the Deploy GitHub Pages workflow if needed. Relative assets are compatible with repository subpaths. GitHub Actions and actual hosted deployment have not been run here.

## Model limitations

Educational virtual circuits only, not real electrical design or a SPICE replacement. Ideal sources, lumped elements and simplified 10 Ω on / 1 GΩ off diode models; no reverse breakdown, temperature, transistor or op-amp models. No arbitrary waveform generator (sine only), physical instrument emulation, backend, multi-project database, or full translation. Wires connect only explicit pins, and geometric intersections alone do not create connections. AC is linear only; transient uses a fixed time step. DC supports up to 100 parts, transient/AC up to 40; these are input limits, not performance guarantees. Some valid but ill-conditioned circuits can be rejected. See `docs/architecture.md`.

MIT license. Contributions and reproducible bug reports are welcome.

## Version 3.0 — Web workbench refresh

Original SVG branding, a unified dark UI, syntax-highlighted sketch editing, draggable graphical virtual parts, canvas zoom, local project JSON import, four additional MCU example presets (nine total), and a sampled GPIO logic trace. GPIO routing still uses the part's signal selector rather than a physical netlist. Logic trace samples at virtual 20 ms intervals and is not a hardware logic analyzer; PWM carrier and shorter pulses are not represented. No AVR/ESP32 firmware execution, physical breadboard model, or external Arduino libraries. No native mobile application required. Browser interaction verification was blocked by the execution environment; the 33 existing numerical and interpreter tests and static build passed.

## Version 3.1 — Digital instruments and UI refresh

Original SVG palette symbols, responsive analog workspace, selected-component digital DC voltage/current/power readouts, and per-component result cards. Meter symbols V/A/W are calculated readouts, not independently wired electrical models. Voltage and current sources retain distinct symbols. Solver, project schema and MCU interpreter are unchanged. Added three instrument formatting tests; run the entire suite before deploying.

## Version 3.2 — Wired virtual instruments

VM (10 MΩ), AM (0.01 Ω shunt), OSC (1 MΩ) are finite-resistance two-terminal devices with editable input/shunt resistance. Use VM/OSC in parallel and AM in series in the virtual circuit. OSC displays the selected voltage trace in Transient mode. GEN is a zero-offset sine source with editable peak amplitude and frequency (default 50 Hz); DC is zero and AC sweep uses peak amplitude. Transient requires at least 20 samples per cycle in the UI. Four extra runnable labs and a focus view are included. No hardware emulation, automatic ranging, BJT/MOSFET or op-amp models; 22 runnable analog labs, not 50.

### Capture a GPIO trace

In **MCU Lab → Logic Analyzer**, choose a GPIO and start the simulation. Stop to inspect the waveform or select **Export CSV** to download the current buffer (up to 100 samples). Columns are simulated time in milliseconds, GPIO number, and digital level (0 or 1). The plot spans the timestamps of the visible samples. Choosing another pin clears the capture.
