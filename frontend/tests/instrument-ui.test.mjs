import test from 'node:test';
import assert from 'node:assert/strict';
import {meterReadings} from '../src/instrument-ui.mjs';
test('digital instruments convert amperes and watts to milli-units',()=>{assert.deepEqual(meterReadings({v:5,i:.005,power:.025}).map(x=>[x.value,x.unit]),[['5.0000','V'],['5.0000','mA'],['25.0000','mW']])});
test('unavailable and non-finite readings do not look like zero',()=>{assert.deepEqual(meterReadings(undefined).map(x=>x.value),['—','—','—']);assert.deepEqual(meterReadings({v:Infinity,i:NaN,power:0}).map(x=>x.value),['—','—','0.0000'])});
test('signed and tiny values remain visible',()=>{const a=meterReadings({v:-2,i:-.001,power:1e-12});assert.equal(a[0].value,'-2.0000');assert.equal(a[1].value,'-1.0000');assert.equal(a[2].value,'1.000e-9')});
