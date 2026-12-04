# Validation

Automated: 23 Node tests (DC, transient, AC, diode, validation, all supported lab circuits) and static build passed in Node 22.16.0. Browser smoke test was attempted but the environment blocked loopback navigation (ERR_BLOCKED_BY_ADMINISTRATOR); no browser test or screenshot is claimed. GitHub Actions deployment and physical Android browser testing remain unverified.

Manual browser checklist:
1. Open the local URL; Demo → Run DC; resistor 5 mA / 25 mW.
2. Tap a component and place it on the canvas; select and drag it; rotate and undo.
3. Choose Wire; connect two pins; delete a wire in the Wires panel; confirm missing ground errors.
4. Open RC and AC filter labs; choose the capacitor signal; run and inspect both plots.
5. Export CSV, SVG and JSON; import JSON; save/reload.
6. Change theme, inspect mobile portrait and landscape, pan and zoom.
7. After successful first online visit, reload offline and verify service worker assets are present.
8. Enable GitHub Pages, inspect both workflows, open the deployment URL and repeat the demo.


## 1.1.0 update
All 23 numerical tests and static build passed. Chromium navigation to the local server was blocked by the execution environment (ERR_BLOCKED_BY_ADMINISTRATOR); desktop and mobile UI, sketch persistence and offline behavior require manual verification.

## MCU trace export

The current suite covers 44 Node tests, including partial capture scaling and CSV contents. The production build checks every source module and the service worker. A Chromium smoke check at 390 px and 1280 px started and stopped the MCU simulation, downloaded a GPIO trace and cleared its buffer.
