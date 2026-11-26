# MCU lab: educational execution model

Supported statements: `setup`, `loop`, simple declarations and assignments, `if/else`, arithmetic, comparison, Boolean operators, increment/decrement, function calls. No `#include`, loops inside functions, custom functions, arrays, pointers, libraries, interrupts, networking, binary firmware or real hardware control. Numeric values use JavaScript doubles; use `round` for integer PWM. Variables have simplified global lifetime. `const` is accepted but immutability is not enforced. Execution is bounded and uses no eval.

Supported API: pinMode, digitalWrite, digitalRead, analogRead, analogWrite (8-bit), delay, millis, round, Serial.begin, Serial.print, Serial.println. Virtual APIs: simTemperature(), simHumidity(), servoWrite(pin, angle), oledPrint(value). OLED/LCD share one virtual text output; one DHT22 sensor. GPIO mappings are selected via the parts panel, not electrical netlist connections; the breadboard is illustrative. Pin capabilities and PWM behavior are simplified, not hardware specifications. Timing is approximate.

Run locally: `cd frontend && npm ci --offline && npm test && npm run build && npm run dev`. Open the main page and MCU Lab. Select a demo, load, start. Try changing sensor sliders and button state. Stop freezes output; Reset clears output; Start restarts execution. Save stores one project locally; Export downloads JSON for inspection.

Browser QA: attempted Chromium/Playwright navigation but environment blocked local navigation with ERR_BLOCKED_BY_ADMINISTRATOR. Manual Android, offline and hosted deployment checks remain required.
