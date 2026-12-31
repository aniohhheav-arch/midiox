// Who lives in the Vintage line. Written from vintage/texts.py
const WHO = [
 {
  "id": "tacky",
  "name": "Tacky",
  "line": "An old bar piano with thumbtacks in the hammers, and somebody living in it.",
  "plays": true,
  "price": 29,
  "start": [
   "Play. He plays with you.",
   "Click him, hold a chord: ragtime, stride, boogie, a waltz, a chase, closing time.",
   "Play softly and he closes his eyes."
  ]
 },
 {
  "id": "toby",
  "name": "Toby",
  "line": "A swing organist with nine real drawbars and a horn that turns.",
  "plays": true,
  "price": 29,
  "start": [
   "Play, and pull the little drawbars under the knobs.",
   "Click him, hold a chord: swing, church, greasy, ball game, slow dance.",
   "The mod wheel makes the horn turn fast.",
   "Drag the word Pipes on the screen up: a real pipe organ behind him."
  ]
 },
 {
  "id": "nimbus",
  "name": "Nimbus",
  "line": "A cloud that plays pads.",
  "plays": true,
  "price": 29,
  "start": [
   "Hold a chord.",
   "Click the word on the right of the screen: strings, wine glasses, pipes, bowed metal, tape, flutes, saws.",
   "Click him, hold a chord: he drifts, rains, breathes, or watches the sun come up."
  ]
 },
 {
  "id": "volt",
  "name": "Volt",
  "line": "A lightning bolt with a keyboard round his neck. One voice, loud.",
  "plays": true,
  "price": 29,
  "start": [
   "Play one note at a time.",
   "Click him, hold a chord: he takes a solo, climbs, drives at night, or goes to the arcade.",
   "Drag the word Echo on the screen."
  ]
 },
 {
  "id": "boom",
  "name": "Boom",
  "line": "A speaker who is all bottom.",
  "plays": true,
  "price": 29,
  "start": [
   "Play low notes. Use headphones or a big speaker: a phone cannot play this.",
   "Click him, hold a chord: he writes the bassline.",
   "Auto duck: he makes room for the kick, in time with your song."
  ]
 },
 {
  "id": "chet",
  "name": "Chet",
  "line": "A peanut with a hat and five real guitars.",
  "plays": true,
  "price": 49,
  "start": [
   "Click a guitar in the list: he swaps it.",
   "Play a chord: it rolls over the strings, as fast as you turn Strum speed. \"Strum detect\" off: all at once.",
   "\"Auto chord\" on: one key is a whole chord, or hold any chord and his hand finds it on the neck.",
   "Click him, hold a chord: he keeps time. Four to the bar, hot club, ragtime thumb, boogie, surf, a dance floor, campfire, and he takes a solo.",
   "C1 to B1 are his hands. C strum down, D strum up, E one string after the other, F mute, G slide, A bend, B roll. The black ones: C# a dead stroke, D# a hand on the strings, F# fingers that squeak, G# a knock on the wood, A# the next guitar.",
   "Click the six strings: a strum. The numbers are the frets."
  ]
 },
 {
  "id": "juke",
  "name": "Juke",
  "line": "Hold one key and a whole band plays.",
  "plays": true,
  "price": 29,
  "start": [
   "Hold a key from C2 up. He knows the chords.",
   "Five records: click one, or press C1 to E1.",
   "No keyboard? Press a play button.",
   "F1 a horn stab, F#1 a scratch, G1 a drum fill, G#1 down the piano, A1 the band stops, A#1 a crash, B1 the bell.",
   "Selector on Auto-transpose: hold your own chords."
  ]
 },
 {
  "id": "roll",
  "name": "Roll",
  "line": "A player piano. You hold a chord, he makes the groove.",
  "plays": true,
  "price": 29,
  "start": [
   "Hold a chord, or one key.",
   "Style: ragtime, swing, arp, stride. C1 to D#1 do the same.",
   "Click him for another pattern. E1 to B1 do the same.",
   "His notes also come out as MIDI: in Ableton, make a MIDI track with another instrument and choose Roll under \"MIDI From\"."
  ]
 },
 {
  "id": "slicer",
  "name": "Slicer",
  "line": "A sampler from the age of shellac: sixteen old records, each cut into sixteen pieces.",
  "plays": true,
  "price": 49,
  "start": [
   "C1 to D#2: a piece each, for as long as you hold the key. Or press the pads.",
   "E2 to B2: he cuts it himself. As it was, shuffled, stutter, backwards, half speed, double time, a beat, and stop.",
   "C3 and up: the last piece, in every note.",
   "Click him: he cuts it another way.",
   "Load sample, or drop a file on the window: a sound of your own.",
   "Drag the lines on the wave. Twice on a line: it is gone. Manual chop: every click is a cut."
  ]
 },
 {
  "id": "jab",
  "name": "Jab",
  "line": "A beat box with two red gloves and sixteen pads. Every pad is its own.",
  "plays": true,
  "price": 49,
  "start": [
   "Click a pad, or press C1 to D#2. The lowest row is pad 1 to 4. The higher you click on a pad, the harder the hit.",
   "Thirty-two kits: the arrows under the pads.",
   "Click a pad and everything to the right of it belongs to this pad. Once: it plays to its end. While held: until you let go. On / off: a hit starts it, the next hit stops it. Loop, in time with your song, backwards.",
   "Click the name under the glass: a list of thirteen hundred sounds. Write what you want, click, it is on the pad. The arrows next to the name: the next one of the same kind.",
   "Pull the two flags on the glass: where the sound starts, where it ends.",
   "Hit harder: louder, brighter, higher, or another sound altogether. Four knobs say how much.",
   "Drop your own sound files on a pad, or click My file. Several at once: one pad after the other. \"Keep this kit\" puts all of it into one file, your sounds too.",
   "The sixteen pads can also play one sound: soft to loud, low to high, or cut into sixteen pieces.",
   "E2 and up: the chosen pad as a tune. C4 is as it was."
  ]
 },
 {
  "id": "archive",
  "name": "Archive",
  "line": "A crate digger with six drawers of eighty things: loops, stabs, instruments, noises and whistles, many of them off old records, and a turntable to hear them on.",
  "plays": true,
  "price": 49,
  "start": [
   "Open a drawer, click a name. It plays in time with your song. Twice: from the start.",
   "Hold and pull it into your song, from the list or from the button. It arrives as a WAV, just as it sounds now: tempo, key, age and dust.",
   "Send to Slicer, Send to Spinner: it is on their track a moment later. They have to be open.",
   "Put your hand on the record and turn it: scratch. Click on the wave: the needle goes there.",
   "Make a set of your own: tick up to sixteen sounds out of any drawer and click \"Keys play\" above the list. The first one you ticked is on C2. It is saved with your song.",
   "TAGS shows what you ticked, TEMPO what is about as fast as your song, KEY one key. They look in all six drawers.",
   "With keys: C1 to B1 the same record in that key. C2 to D#3 the sixteen things with the red line next to them, or your own, while you hold them. Harder is louder and brighter. E3 and up: this one as a tune, C4 is as it was."
  ]
 },
 {
  "id": "crate",
  "name": "Crate",
  "line": "A trunk with sixteen hundred sounds, and one field to find them.",
  "plays": true,
  "price": 49,
  "start": [
   "Click the field and write: dusty drums, sax loop, guitar in Am, spy 120-140, one shot bell. The list answers while you write. Return plays the first one, the arrows go up and down, Escape empties the field.",
   "Click the empty field: every kind of sound there is, as a button.",
   "Click a name: it plays, in time with your song. Click the head of a column: slowest first, longest first.",
   "Hold a name and pull it into your song. It arrives as a WAV, just as it sounds now: tempo, pitch, age, room and crunch. The files lie in Documents, MIDIOX, Crate.",
   "The star next to a name keeps it. Write \"starred\" and you have them all. They are saved with your song.",
   "With keys: C1 to B2 this sound, low to high, C2 is as it was. C3 to D#4 the same loop in pieces. E4 and up what stands in the list, from the top."
  ]
 },
 {
  "id": "bandjam",
  "name": "Band Jam",
  "line": "Seven players on one stage, and a man with four tapes. Hold a chord and swap who plays it.",
  "plays": true,
  "price": 49,
  "start": [
   "Hold a chord. Click a name on the board, or press a white key from C1 to B1: Toby, Chet, Bea and Lou, Tacky, Nimbus, Juke, Slicer. He takes over in the middle of your chord.",
   "Click a lamp: he plays along. D#1 does the same with the one before.",
   "Click the plate under the stage, or F#1 and G#1: he plays something else. Six pieces each.",
   "Spinner: click his name, or A#1. He waits for the bar, records two bars of everybody, and goes round with them. Four times. His lamp: he forgets.",
   "C#1: back to the one before."
  ]
 },
 {
  "id": "oxy",
  "name": "Oxy",
  "line": "A glass tube with a temper. Warm at one, on fire at eleven.",
  "plays": false,
  "price": 29,
  "start": [
   "Put it on anything: drums, bass, a voice, the whole song.",
   "Turn Tube drive. It stays as loud as it was, so you hear the tube and not the volume.",
   "Click him: he drinks something else. Fizz, fog, lightning on every hit, growth, laughing gas."
  ]
 },
 {
  "id": "switch",
  "name": "Switch",
  "line": "A telephone operator for your stereo. Gain, pan, polarity, mono, and cords you can pull.",
  "plays": false,
  "price": 29,
  "start": [
   "Put it on any track, or on the whole song. With nothing turned, what comes out is exactly what came in.",
   "Pull a cord from a sound (left, right, middle, sides) to an output. Pull a cord out at the output. A click plugs in and out.",
   "Click him: a local call, long distance, or he swaps left and right on the beat."
  ]
 },
 {
  "id": "spinner",
  "name": "Spinner",
  "line": "A looper with four tapes and a merry-go-round.",
  "plays": false,
  "price": 29,
  "start": [
   "Put it on any track with sound. Press play: he brings three old tapes, and the fourth is empty.",
   "Rec: he waits for the bar, records what comes in, and goes round with it.",
   "Overdub: one more layer on top. Undo takes the whole layer away again.",
   "Click a tape to choose it. The slider is how loud, the lamp is mute.",
   "Drop a sound file on the window: it goes on the tape you chose, in time with your song.",
   "With keys: C1, D1, E1, F1 mute the four tapes. C#1 rec, D#1 overdub, F#1 tape stop, G1 reverse, G#1 half speed, A1 undo, B1 play. C2 and up: all tapes in another key, C3 is as it was.",
   "Your loops are saved with your song."
  ]
 },
 {
  "id": "slicerfx",
  "name": "Slicer FX",
  "line": "Slicer for any track: he cuts up whatever plays there.",
  "plays": false,
  "price": 29,
  "start": [
   "Put it on an audio track, or behind an instrument on the same track. Press play.",
   "The arrows under the wave: what he does. Shuffled, stutter, backwards, half speed, double time, a beat, or nothing.",
   "Catch 2 bars: he keeps them, and goes on when the track is silent. Your song keeps them too. Click again: live.",
   "Keys play the pieces. In Ableton: a MIDI track, \"MIDI To\", Slicer FX.",
   "Your key for Slicer opens this one too."
  ]
 },
 {
  "id": "masterdesk",
  "name": "Master Desk",
  "line": "One thing for the end of every song: tape, tone, compressor, width and a ceiling. And six curves you draw.",
  "plays": false,
  "price": 49,
  "start": [
   "Put him last on your song, or on a group of tracks. Pick a preset.",
   "Draw: pick a tab, then pull a curve on the board. It runs with your song and comes round again after 4, 8, 16 or 32 bars.",
   "Pull a point to move it, twice on a point: gone. An empty board has a handle on the left: how it lies all the time.",
   "Click him, or Auto draw: he draws one himself. Again: another one.",
   "Write: press play and hold the mouse on the board. He writes what your hand does. Latch: he goes on when you let go."
  ]
 },
 {
  "id": "plumb",
  "name": "Plumb",
  "line": "A pocket watch that measures: needles, loudness, true peak, dynamic range, correlation.",
  "plays": false,
  "price": 29,
  "start": [
   "Put him last on your song. What goes through him comes out exactly the same.",
   "Turn Target to where the song is going. When the lamp Target reached is on, you are within 1 LU of it.",
   "Press Reset, then play the whole song once: the right-hand face shows the average.",
   "Click him: he strikes a tuning fork. First an A, then the six strings of a guitar."
  ]
 },
 {
  "id": "scope",
  "name": "Scope",
  "line": "A television that shows your sound: spectrum, cloud, two traces, loudness, correlation.",
  "plays": false,
  "price": 29,
  "start": [
   "Put him last on your song. What goes through him comes out exactly the same.",
   "Rest the mouse on the spectrum: he says how many Hertz that is, and how loud.",
   "Press play in your music program: he measures the loudness from the start.",
   "Click him: another channel."
  ]
 },
 {
  "id": "luma",
  "name": "Luma",
  "line": "A magic lantern. He throws your sound on the wall, as mountains or as a map.",
  "plays": false,
  "price": 29,
  "start": [
   "Put him on any track, or last on your song. What goes through him comes out exactly the same.",
   "Left is low, right is high. The front is now, the back is a few seconds ago.",
   "Drag the picture: you walk around it. Tilt 3D view: from above, like a map.",
   "Rest the mouse on a spot: he says how many Hertz, which note, how long ago and how loud.",
   "Click him: another film."
  ]
 }
];
const $ = i => document.getElementById(i), esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const card = p => `<li><button class="coin" data-p="${p.id}"><img src="img/v/${p.id}.jpg" width="520" height="520" alt="" loading="lazy"><span><b>${esc(p.name)}</b>${esc(p.line)}</span></button></li>`;
$('band').innerHTML = WHO.filter(p => p.plays).map(card).join(''); $('crew').innerHTML = WHO.filter(p => !p.plays).map(card).join('');
const box = $('box'), film = $('film'); let from = null;
function show(id, push = true) {
  const p = WHO.find(w => w.id === id); if (!p) return; $('who').textContent = p.name; $('what').textContent = p.line; $('how').innerHTML = p.start.map(s => `<li>${esc(s)}</li>`).join(''); $('cost').textContent = '$' + p.price; film.src = `video/v/${id}.mp4`; film.poster = `img/v/${id}.jpg`;
  if (!box.open) box.showModal(); box.scrollTop = 0; film.play().catch(() => {}); if (push) history.replaceState(null, '', '#' + id);
  const i = WHO.indexOf(p); $('next').dataset.p = WHO[(i + 1) % WHO.length].id; $('next').textContent = 'Next: ' + WHO[(i + 1) % WHO.length].name;
}
document.addEventListener('click', e => { const b = e.target.closest('[data-p]'); if (b) { if (b.classList.contains('coin')) from = b; $('song').pause(); show(b.dataset.p); } else if (e.target === box) box.close(); });
$('shut').onclick = () => box.close(); box.addEventListener('close', () => { film.pause(); film.removeAttribute('src'); film.load(); history.replaceState(null, '', location.pathname); from?.focus(); });
if (location.hash.length > 1) show(location.hash.slice(1), false);
