// Builds the whole orchestra of The Mission, away from the page and the sound, and sends it over one instrument at a time.
importScripts('core.js', 'mission.js', '../kits/team2.js');
onmessage = () => { const toy = makeToy(Uint8Array.from(atob(ENGINES.mission), c => c.charCodeAt(0)).buffer, 48000), n = withKits(toy, () => toy.x.build()); for (let i = 0; i < n; i++) { const p = toy.x.sound(i), d = new Float32Array(toy.x.memory.buffer, p, toy.x.made()).slice(); postMessage([i, d], [d.buffer]); } postMessage('done'); };
