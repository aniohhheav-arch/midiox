// Works out all the sounds of Root Access, away from the page and the sound, and sends it over one instrument at a time.
importScripts('core.js', 'rootaccess.js');
onmessage = () => { const toy = makeToy(Uint8Array.from(atob(ENGINES.rootaccess), c => c.charCodeAt(0)).buffer, 48000), n = withKits(toy, () => toy.x.build()); for (let i = 0; i < n; i++) { const p = toy.x.sound(i), d = new Float32Array(toy.x.memory.buffer, p, toy.x.made()).slice(); postMessage([i, d], [d.buffer]); } postMessage('done'); };
