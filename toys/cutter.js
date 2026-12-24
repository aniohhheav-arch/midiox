// Carat thinks here, and another copy of this paints its diamond: away from the page and the sound, so that nobody has to wait.
importScripts('core.js', 'carat.js'); let toy; const copy = (p, n) => new Float32Array(toy.x.memory.buffer, p, n).slice();
onmessage = e => {
  const [what, ...a] = e.data; if (what === 'init') toy = makeToy(Uint8Array.from(atob(ENGINES.carat), c => c.charCodeAt(0)).buffer, a[0]); else if (what === 'msg') toy.msg(a[0]); else if (what === 'layer') { toy.x.high(); new Uint8Array(toy.x.memory.buffer, toy.x.pic(), a[1].length).set(a[1]); toy.x.layer(a[0]); }
  else if (what === 'work') { const p = toy.x.work(a[0]), d = copy(p, toy.x.worked()); postMessage(['cut', d], [d.buffer]); } else if (what === 'draw') { toy.state().set(a[0]); const p = toy.x.draw(...a[1]), n = 870 * toy.x.high() * 4, px = toy.x.memory.buffer.slice(p, p + n), g = []; for (let i = 0; i < 8; i++) g.push(...copy(toy.x.jewel(i), 4)); postMessage(['px', px, g], [px]); }
};
