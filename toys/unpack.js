// Unpacks one real instrument at a time, away from the page and the sound.
importScripts('core.js', 'kits.js');
onmessage = e => { const n = e.data; try { const b = s => Uint8Array.from(atob(s), c => c.charCodeAt(0)), toy = makeToy(b(ENGINES.kits).buffer, 48000); importScripts(`../kits/${n}.js`); toy.kit(n, b(KITS[n])); delete KITS[n]; const p = toy.x.kitTones(), d = new Float32Array(toy.x.memory.buffer, p, toy.x.kitCount()).slice(); postMessage([n, d], [d.buffer]); } catch (q) { console.warn(q); postMessage([n, null]); } };
