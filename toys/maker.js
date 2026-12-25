// Makes Concierge's instruments, away from the page and the sound, so that neither has to wait.
importScripts('core.js', 'concierge.js'); let toy;
onmessage = e => { toy ??= makeToy(Uint8Array.from(atob(ENGINES.concierge), c => c.charCodeAt(0)).buffer, 48000); const [p, s] = e.data, at = withKits(toy, () => toy.x.make(p, s)), d = new Float32Array(toy.x.memory.buffer, at, toy.x.made()).slice(); postMessage([p * 100 + s, d], [d.buffer]); };
