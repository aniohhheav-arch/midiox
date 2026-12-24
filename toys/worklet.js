registerProcessor('toy', class extends AudioWorkletProcessor {
  constructor(o) { super(); this.toy = makeToy(o.processorOptions.bytes, sampleRate); this.n = 0; this.port.onmessage = e => this.toy.msg(e.data); }
  process([i], [o]) { const L = o[0], R = o[1] || new Float32Array(L.length); if (this.toy.render(L, R, L.length, i?.[0])) this.port.postMessage('end'); if ((this.n += L.length) > sampleRate / 32) { this.n = 0; this.port.postMessage(this.toy.state().slice()); } return true; }
});
