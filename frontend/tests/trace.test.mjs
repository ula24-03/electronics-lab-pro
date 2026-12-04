import test from 'node:test';
import assert from 'node:assert/strict';
import { tracePath, traceCsv } from '../src/trace.mjs';

const samples = [{t: 60, high: false}, {t: 80, high: true}, {t: 100, high: false}];
test('partial capture uses the same time range as the axis labels', () => {
    assert.equal(tracePath(samples), 'M48 80 H313 V24 H578 V80');
    assert.equal(tracePath([]), '');
    assert.equal(tracePath(samples.slice(1, 2)), 'M48 24');
});
test('export includes simulation time, GPIO and digital level in capture order', () => {
    assert.equal(traceCsv(2, samples), 'time_ms,gpio,level\r\n60,2,0\r\n80,2,1\r\n100,2,0\r\n');
});
