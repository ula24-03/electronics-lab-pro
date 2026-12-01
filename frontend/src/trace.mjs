/** Build a step plot whose endpoints match the displayed simulation times. */
export function tracePath(samples) {
    if (!samples.length) return '';
    const first = samples[0].t;
    const span = samples.at(-1).t - first;
    return samples.map(({ t, high }, index) => {
        const x = 48 + (span ? (t - first) * 530 / span : 0);
        const y = high ? 24 : 80;
        return index === 0 ? `M${x} ${y}` : ` H${x} V${y}`;
    }).join('');
}

export function traceCsv(pin, samples) {
    const rows = samples.map(({ t, high }) => [t, pin, Number(high)].join(','));
    return ['time_ms,gpio,level', ...rows].join('\r\n') + '\r\n';
}
