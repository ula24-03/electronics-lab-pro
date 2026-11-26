# Changelog

## 1.0.0 — portfolio package
- Added RLC transient, linear AC sweep and educational diode/LED models.
- Added 18 runnable example circuits, result plots and CSV/SVG exports.
- Replaced dependency-heavy build with native JavaScript modules and zero-package build.
- Added PWA assets, deployment workflow, documentation and 23 tests.
- Browser and actual hosted deployment verification remains pending.

## 0.1.0
- Initial DC circuit editor and solver.

## 1.1.0 — Split-pane workbench
- Original Wokwi-inspired editor and light circuit workspace, colored wires and illustrated component bodies.
- Local sketch draft editor, live read-only diagram JSON, ESP32 board illustration, results monitor.
- ESP32 firmware is not compiled or emulated; illustration is not a circuit component. Start runs the existing circuit solver only.
- Preserved all 23 engine tests and static hosting. Browser interaction verification remains pending.
