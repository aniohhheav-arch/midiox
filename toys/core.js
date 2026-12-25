// Runs one plugin's own engine (WebAssembly). Used twice: in the audio thread for the sound, in the page for the picture.
globalThis.makeToy = (bytes, sr) => {
  const mod = new WebAssembly.Module(bytes), im = {};
  for (const i of WebAssembly.Module.imports(mod)) (im[i.module] ??= {})[i.name] = () => 0;
  let x; for (const m in im) if (im[m].clock_time_get) im[m].clock_time_get = (id, how, at) => { new DataView(x.memory.buffer).setBigUint64(at, BigInt(Math.round((globalThis.performance ? performance.now() : Date.now()) * 1e6)), true); return 0; };
  x = new WebAssembly.Instance(mod, im).exports; x._initialize?.(); x.init?.(sr);
  let t = 0, seq = null, at = 0, start = 0, asleep = true, rest = 0, ears = false;
  const write = s => { const b = typeof s === 'string' ? new TextEncoder().encode(s + '\0') : s; new Uint8Array(x.memory.buffer, x.text(), b.length).set(b); }, read = () => { const m = new Uint8Array(x.memory.buffer, x.text(), 16384); return new TextDecoder().decode(m.slice(0, m.indexOf(0))); };
  const held = new Set(), on = (n, v) => { asleep = false; rest = 0; held.add(n); x.on(n, v); }, off = n => { held.delete(n); x.off(n); };
  const stop = () => { if (!seq) return; for (const e of seq.ev) if (e.set && e.back !== undefined) x.set(e.set[0], e.back); for (const n of [...held]) off(n); seq = null; };
  return {
    x, write, read,
    missing() { if (!x.missing) return []; const m = new Uint8Array(x.memory.buffer, x.missing(), 512); return new TextDecoder().decode(m.slice(0, m.indexOf(0))).split(' ').filter(Boolean); },                 // the recordings it asked for and did not get
    kit(name, b) { const n = new TextEncoder().encode(name + '\0'), p = x.kit(n.length + b.length), m = new Uint8Array(x.memory.buffer, p, n.length + b.length); m.set(n); m.set(b, n.length); x.kitted(); },
    msg(m) {
      if (m[0] === 'on') on(m[1], m[2]); else if (m[0] === 'off') off(m[1]); else if (m[0] === 'set') { x.set(m[1], m[2]); asleep = false; rest = 0; }
      else if (m[0] === 'hand') { x.hand(m[1], m[2], m[3], m[4]); asleep = false; rest = 0; } else if (m[0] === 'seq') { stop(); seq = m[1]; at = 0; start = t + sr * .05; asleep = false; rest = 0; }
      else if (m[0] === 'stop') { stop(); x.quiet(); } else if (m[0] === 'clip') { const p = x.clip(m[1], m[2].length); new Float32Array(x.memory.buffer, p, m[2].length).set(m[2]); x.clipped?.(); }            // a recording, or a sound that a worker made
      else if (m[0] === 'tones') { const p = x.tones(m[1].length); new Float32Array(x.memory.buffer, p, m[1].length).set(m[1]); x.toned(); }                   // a real instrument, unpacked by a worker
      else if (m[0] === 'call') { x[m[1]](...m.slice(2)); asleep = false; rest = 0; }
      else if (m[0] === 'text') { write(m[1]); x.told(); }
      else if (m[0] === 'ears') { ears = m[1]; asleep = false; rest = 0; }
    },
    render(L, R, n, ear) {                                             // n is at most 1024
      if (asleep) { L.fill(0); R.fill(0); return false; }
      const bpm = seq ? seq.bpm : 120, beat = seq ? (t - start) / sr * bpm / 60 : 0; let ended = false;
      if (seq) { while (at < seq.ev.length && seq.ev[at].b <= beat) { const e = seq.ev[at++]; x.tick?.(Math.max(0, beat), bpm, 1); if (e.set) x.set(...e.set); else if (e.v) on(e.n, e.v); else off(e.n); } if (beat > seq.len) { stop(); ended = true; } }
      if (ear && ears && x.mic) new Float32Array(x.memory.buffer, x.mic(), n).set(ear); x.run(n, Math.max(0, beat), bpm, seq && beat >= 0 ? 1 : 0); const m = x.memory.buffer; L.set(new Float32Array(m, x.left(), n)); R.set(new Float32Array(m, x.right(), n)); t += n;
      rest = !seq && !held.size && !ears && new Float32Array(m, x.state(), 1)[0] < .0002 ? rest + n : 0; if (rest > sr * 6) asleep = true;                // nothing to hear: stop working
      return ended;
    },
    state: () => new Float32Array(x.memory.buffer, x.state(), 1024)
  };
};
// In a worker: does f(). If a recording was missing, gets it and does f() again. Without it, a calculated sound plays
globalThis.withKits = (toy, f) => { let p = f(); const need = toy.missing(); for (const n of need) try { if (!globalThis.KITS?.[n]) importScripts(`../kits/${'chops spic pizz stab orch hands nylon kalimba'.split(' ').includes(n) ? 'small' : n}.js`); toy.kit(n, Uint8Array.from(atob(KITS[n]), c => c.charCodeAt(0))); } catch (e) { console.warn(e); } return need.length ? f() : p; };
