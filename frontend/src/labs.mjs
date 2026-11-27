import {example,series} from './engine.mjs';
function parallel(){const p=example();p.parts[0].value=10;p.parts.push({id:'R2',kind:'R',value:1000,x:380,y:240,rotation:0});p.wires.push({a:'V1:a',b:'R2:a'},{a:'V1:b',b:'R2:b'});return p;}
export const labs=[
['Ohm qonuni','DC',example,'R1: 5 mA, 25 mW'],
['Ketma-ket rezistorlar','DC',()=>series([['V',10],['R',1000],['R',1000]]),'Har rezistorda 5 V, 5 mA'],
['Parallel rezistorlar','DC',parallel,'Manba toki 20 mA (chiqish yo‘nalishi)'],
['Aralash ulanish','DC',()=>{const p=parallel();p.parts.push({id:'R3',kind:'R',value:500,x:510,y:140,rotation:0});p.wires=p.wires.filter(w=>w.a!=='V1:a'&&w.b!=='V1:a');p.wires.push({a:'V1:a',b:'R3:a'},{a:'R3:b',b:'R1:a'},{a:'R3:b',b:'R2:a'});return p;},'Manba toki 10 mA'],
['KCL','DC',parallel,'Tugunda toklar yig‘indisi nol'],
['KVL','DC',()=>series([['V',12],['R',2000],['R',1000]]),'8 V + 4 V = 12 V'],
['Kuchlanish bo‘lgichi','DC',()=>series([['V',12],['R',2000],['R',1000]]),'R3: 4 V'],
['Tok bo‘lgichi','DC',parallel,'Har shoxobchada 10 mA'],
['Ideal kalit','DC',()=>series([['V',5],['R',1000],['S',1]]),'Yopiq: 5 mA; ochiq: 0 mA'],
['Quvvat','DC',example,'Rezistor quvvati 25 mW'],
['RC zaryadlanish','Transient',()=>series([['V',5],['R',1000],['C',.0001]]),'τ=0.1 s; 0.1 s da ≈3.16 V'],
['RL o‘tish jarayoni','Transient',()=>series([['V',5],['R',100],['L',1]]),'τ=0.01 s; tok 50 mA ga yaqinlashadi'],
['RLC o‘tish jarayoni','Transient',()=>series([['V',5],['R',100],['L',.1],['C',.0001]]),'Kondensator kuchlanishi 5 V ga yaqinlashadi'],
['AC impedans','AC',()=>series([['V',1],['R',1000],['C',1e-7]]),'Chastotaga bog‘liq kuchlanish'],
['Past chastota filtri','AC',()=>series([['V',1],['R',1000],['C',1e-7]]),'C3: cutoff ≈1591.55 Hz, −3.01 dB re 1 V'],
['Yuqori chastota filtri','AC',()=>series([['V',1],['C',1e-7],['R',1000]]),'R3: cutoff ≈1591.55 Hz'],
['Diod virtual modeli','DC',()=>series([['V',5],['R',1000],['D',.7]]),'≈4.257 mA, soddalashtirilgan model'],
['LED virtual modeli','DC',()=>series([['V',5],['R',1000],['LED',2]]),'≈2.970 mA, soddalashtirilgan model'],
['NPN tranzistor','Unavailable',null,'Keyingi versiya: model mavjud emas'],
['Op-Amp invertor/noinvertor','Unavailable',null,'Keyingi versiya: model mavjud emas']];

// v3.2 finite-impedance virtual instruments.
function withMeter(kind){const p=example();if(kind==='AM'){const q={id:'AM1',kind,value:.01,x:240,y:120,rotation:0};p.parts.push(q);p.wires=p.wires.filter(w=>!(w.a==='V1:a'&&w.b==='R1:a'));p.wires.push({a:'V1:a',b:'AM1:a'},{a:'AM1:b',b:'R1:a'});}else{p.parts.push({id:kind+'1',kind,value:kind==='VM'?1e7:1e6,x:480,y:190,rotation:90});p.wires.push({a:'R1:a',b:kind+'1:a'},{a:'R1:b',b:kind+'1:b'});}return p;}
function sineLab(){const p=withMeter('OSC');p.parts[0]={...p.parts[0],kind:'GEN',frequency:50};return p;}
labs.push(['Voltmetr: parallel ulanish','DC',()=>withMeter('VM'),'10 MΩ input; VM1: 5 V'],['Ampermetr: ketma-ket ulanish','DC',()=>withMeter('AM'),'0.01 Ω shunt; AM1 ≈ 5 mA'],['Ossillograf: RC zaryadlanish','Transient',()=>{const p=series([['V',5],['R',1000],['C',.0001]]);p.parts.push({id:'OSC1',kind:'OSC',value:1e6,x:510,y:240,rotation:90});p.wires.push({a:'C3:a',b:'OSC1:a'},{a:'C3:b',b:'OSC1:b'});return p;},'OSC1: kondensator kuchlanishi'],['Sinus generatori va ossillograf','Transient',sineLab,'50 Hz, 5 V peak; OSC1 waveform']);
