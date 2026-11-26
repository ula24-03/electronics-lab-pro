# Numerical architecture

Pin identifiers are mapped by union-find to electrical nodes. All grounds share the reference node. MNA stamps linear conductances and independent ideal sources; Gaussian elimination with partial pivoting solves the system. Currents use the passive sign convention from pin a to pin b. Power is V*I.

Backward Euler capacitor: i = C/dt * (v - v_previous). Inductor: i = i_previous + dt/L * v. All initial states are zero. DC sources remain constant from the first step. Diodes use a piecewise-linear threshold, 10 ohm conducting resistance, and 1 Gohm off resistance with a bounded active-set loop. The model can fail to converge and reports an error.

AC uses admittances 1/R, jωC, 1/(jωL), with real and imaginary blocks in MNA. Source values represent real phasor amplitudes. Plots are dBV (not gain unless the reference source is 1 V) and phase. Time and frequency arrays are bounded. No external libraries or services.

Projects are schema version 1 and compatible with the earlier v0.1.0 JSON. Wires connect pin IDs, not graphical intersections. Static frontend can be hosted at a subpath. Browser storage is single-project localStorage; backups are JSON exports.
