// Turns 21 points on a hand into something to pull with. Used by the camera window and by the shop page.
//   pinch and move: pull (up and down) and side     shake it: vibrato     open your fingers: let go
globalThis.makePull = () => {
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), far = (a, b) => Math.hypot(a.x - b.x, a.y - b.y); let pinched = false, homeX = 0, homeY = 0, pull = 0, side = 0, shake = 0, lastX = null, turns = [], dir = 0, seen = 0, t0 = 0, size = 0;
  const smooth = (v, to, rate, dt) => v + (to - v) * (1 - Math.exp(-dt * rate));
  return {
    // p: 21 points, x and y in the same unit, y pointing down. t: seconds. Or null when there is no hand
    see(p, t) {
      const dt = clamp(t - t0, .001, .1); t0 = t; if (!p) { seen = 0; pinched = false; lastX = null; turns = []; size = 0; pull = smooth(pull, 0, 14, dt); side = smooth(side, 0, 14, dt); shake = smooth(shake, 0, 14, dt); return { on: false, pinched, pull, side, shake }; }
      const palm = Math.max(1e-6, far(p[0], p[9]), far(p[5], p[17]) * 1.25), curl = [[12, 9], [16, 13], [20, 17]].reduce((s, [tip, root]) => s + clamp((1.55 - far(p[tip], p[0]) / Math.max(1e-6, far(p[root], p[0]))) / .55, 0, 1), 0) / 3, gap = far(p[4], p[8]) / palm, reach = far(p[8], p[0]) / Math.max(1e-6, far(p[5], p[0])); seen++; size = size ? smooth(size, palm, 4, dt) : palm;
      const x = (p[4].x + p[8].x) / 2, y = (p[4].y + p[8].y) / 2;
      if (!pinched && gap < .30 && reach > 1.05 && curl < .75 && seen > 2) { pinched = true; homeY = y + pull * 1.6 * size; homeX = x - side * 1.6 * size; } else if (pinched && (gap > .46 || curl > .95)) pinched = false;
      pull = smooth(pull, pinched ? clamp((homeY - y) / size / 1.6, -1, 1) : 0, pinched ? 34 : 16, dt); side = smooth(side, pinched ? clamp((x - homeX) / size / 1.6, -1, 1) : 0, pinched ? 30 : 16, dt);        // a hand and a half up is all the way up
      if (lastX === null) lastX = x; const v = (x - lastX) / dt / palm, d = Math.abs(v) < 1.1 ? 0 : Math.sign(v); lastX = x; if (d && d !== dir) { if (dir) turns.push(t); dir = d; } turns = turns.filter(q => t - q < .6);                                         // shaking: the hand keeps changing its mind
      shake = smooth(shake, pinched && turns.length >= 3 ? clamp((turns.length - 2) / 4, .25, 1) : 0, turns.length >= 3 ? 12 : 6, dt);
      return { on: true, pinched, pull, side, shake, gap, curl };
    }
  };
};
