// Turns 21 points on a hand into three things to play with: bend, wah and shake. Used by the camera window and by the shop page.
//   pinch and move up or down: bend     close your hand: wah     shake it: vibrato
globalThis.makeGestures = () => {
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), far = (a, b) => Math.hypot(a.x - b.x, a.y - b.y); let pinched = false, home = 0, bend = 0, wah = 0, shake = 0, lastX = null, slowX = 0, turns = [], dir = 0, peak = 0, seen = 0, t0 = 0;
  const smooth = (v, to, rate, dt) => v + (to - v) * (1 - Math.exp(-dt * rate));
  return {
    // p: 21 points, x and y in the same unit, y pointing down. t: seconds. Or null when there is no hand
    see(p, t) {
      const dt = clamp(t - t0, .001, .1); t0 = t; if (!p) { seen = 0; pinched = false; lastX = null; turns = []; bend = smooth(bend, 0, 14, dt); wah = smooth(wah, 0, 14, dt); shake = smooth(shake, 0, 14, dt); return { on: false, pinched, bend, wah, shake }; }
      const palm = Math.max(1e-6, far(p[0], p[9]), far(p[5], p[17]) * 1.25), curl = [[12, 9], [16, 13], [20, 17]].reduce((s, [tip, root]) => s + clamp((1.55 - far(p[tip], p[0]) / Math.max(1e-6, far(p[root], p[0]))) / .55, 0, 1), 0) / 3, gap = far(p[4], p[8]) / palm, reach = far(p[8], p[0]) / Math.max(1e-6, far(p[5], p[0])); seen++;
      const x = (p[4].x + p[8].x + p[0].x * 2) / 4, y = (p[4].y + p[8].y) / 2;
      if (!pinched && gap < .30 && reach > 1.15 && curl < .62 && seen > 2) { pinched = true; home = y + bend / 6 * palm; } else if (pinched && (gap > .46 || reach < 1.02 || curl > .88)) pinched = false;
      bend = smooth(bend, pinched ? clamp((home - y) / palm * 6, -12, 12) : 0, pinched ? 26 : 12, dt);                                    // one palm is six half steps
      wah = smooth(wah, pinched ? 0 : clamp((curl - .35) / .5, 0, 1), 14, dt);
      if (lastX === null) lastX = slowX = x; slowX = smooth(slowX, x, 5, dt); const v = (x - lastX) / dt / palm, d = Math.abs(v) < .8 ? 0 : Math.sign(v); lastX = x; peak = Math.max(peak * .8, Math.abs(x - slowX) / palm); if (d && d !== dir) { if (dir) turns.push(t); dir = d; } turns = turns.filter(q => t - q < .6);       // shaking: the hand keeps changing its mind
      shake = smooth(shake, turns.length >= 3 ? clamp((turns.length - 2) / 4, .25, 1) : 0, turns.length >= 3 ? 12 : 6, dt);
      return { on: true, pinched, bend, wah, shake, gap, curl };
    }
  };
};
