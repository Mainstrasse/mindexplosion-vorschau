// Musik des Shops. Sie entsteht im Browser, es gibt keine Tondateien und keine fremden Aufnahmen.
// Jeder Klangteppich ist eine Beschreibung: Tempo, Akkorde (als MIDI-Noten) und Muster in Achteln.
// Muster: x = betont, o = leise, . = Pause. In zupf und bass stehen Ziffern für den Akkordton. pegel gleicht die Lautstärken an.
// griffe: Gitarrengriffe, dazu schlag (x = Abschlag, o = Aufschlag) oder picken (Ziffer = Saite), klopf = Schlag auf den Korpus.
// piano: weiches E-Piano statt gezupfter Töne. hell: Akkorde für Seiten mit Puppe und Schmetterling. Ein neuer Klang braucht auch einen Eintrag in lib/musik.mjs.
const KLAENGE = {
  verwandlung: { bpm: 68, schlaege: 8, pegel: 1, flaeche: 1, glocken: 1.3,
    akkorde: [[45, 52, 57, 60, 64], [41, 53, 57, 60, 64], [38, 53, 57, 60, 64], [40, 52, 55, 59, 62]],
    hell: [[48, 55, 60, 64, 67, 71], [41, 57, 60, 64, 67, 71], [45, 57, 60, 64, 67, 71], [43, 55, 59, 62, 64, 69]],
    kick: 'x...o...', wisch: '.ox..ox.', zupf: '0.2.4.3.1.3.2.4.', leiter: [72, 74, 76, 79, 81, 84, 86, 88, 91] },
  nachtfalter: { bpm: 52, schlaege: 8, pegel: 0.87, flaeche: 1.15, dunkler: .6, glocken: .5,
    akkorde: [[38, 50, 57, 60, 65], [34, 53, 58, 62, 65], [43, 50, 55, 58, 65], [45, 52, 57, 62, 64]],
    kick: 'o.......', zupf: '0.....2.....3...', leiter: [74, 77, 81, 82, 86, 89] },
  morgentau: { bpm: 60, schlaege: 8, pegel: 1.05, flaeche: .9, glocken: 2.2,
    akkorde: [[48, 55, 64, 66, 71], [50, 57, 62, 66, 69], [47, 55, 59, 62, 66], [45, 52, 60, 64, 67]],
    zupf: '0...3...2...4...', leiter: [74, 76, 78, 79, 83, 86, 88, 90] },
  samt: { bpm: 76, schlaege: 4, pegel: 1.35, swing: .16, flaeche: .5, nach: 1.6, glocken: .15,
    akkorde: [[41, 57, 60, 64, 67], [40, 55, 59, 62, 67], [38, 53, 57, 60, 64], [43, 53, 57, 59, 64]],
    kick: 'x..o.x..', klatsch: '..o...o.', hut: 'oxoxoxox', bass: '0..0.0..', zupf: '1.3..2.4', stab: 'x..o....', leiter: [76, 79, 81, 84] },
  abendrot: { bpm: 126, schlaege: 8, pegel: 1.55, piano: 1, flaeche: .3, nach: 1.6, glocken: 0,
    akkorde: [[38, 57, 60, 64, 65], [43, 53, 57, 59, 64], [48, 55, 59, 62, 64], [45, 55, 61, 64, 70]],
    kick: 'o..oo..oo..oo..o', schelle: 'xoxoxoxo', klick: 'x..x..x...x..x..', bass: '0..11..00..11..0', stab: 'x..o..x...x..o..', leiter: [76, 79, 81],
    melodie: [[0, 0, 77, 0, 76, 0, 0, 72, 0, 0, 74, 0, 0, 0, 0, 0], [0, 0, 76, 0, 74, 0, 0, 71, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 74, 0, 71, 0, 0, 67, 0, 0, 76, 0, 0, 0, 0, 0], []] },
  blauestunde: { bpm: 66, schlaege: 4, pegel: 1.5, piano: 1, swing: .3, flaeche: .35, nach: 2, glocken: .08,
    akkorde: [[36, 55, 58, 62, 63], [41, 55, 57, 60, 63], [46, 53, 57, 60, 62], [43, 53, 59, 63, 65]],
    kick: 'o...o...', wisch: 'x.xox.xo', bass: '0.2.3.2.', stab: 'x..o....', leiter: [75, 79, 82],
    melodie: [[0, 0, 79, 77, 75, 0, 74, 0], [0, 0, 0, 72, 0, 0, 0, 0], [0, 0, 77, 0, 74, 72, 70, 0], [71, 0, 0, 0, 0, 0, 0, 0], [], [0, 0, 75, 0, 79, 0, 81, 0], [77, 0, 0, 0, 74, 0, 0, 0], []] },
  seidenfaden: { bpm: 86, schlaege: 8, pegel: 1.2, piano: 1, flaeche: .75, nach: 2.5, glocken: .4,
    akkorde: [[40, 55, 59, 62, 66], [48, 55, 59, 64, 66], [45, 55, 60, 64, 71], [47, 57, 62, 66, 69]],
    kick: 'x....o..x..o....', klatsch: '....o.......o...', hut: '..o.o.oo..o.o.o.', bass: '0.....0.0..0....', zupf: '1..3..4...2..3..', leiter: [76, 78, 83, 86] },
  mitternacht: { bpm: 112, schlaege: 8, pegel: 1.3, piano: 1, flaeche: .5, nach: 1.5, glocken: .1,
    akkorde: [[41, 56, 60, 63, 67], [46, 56, 60, 62, 65], [39, 55, 58, 62, 65], [48, 55, 58, 63, 65]],
    kick: 'x.x.x.x.', klatsch: '..o...o.', hut: '.x.x.x.x', bass: '0..0..0.0..0.00.', stab: '.x..x....x..o...', leiter: [77, 80, 84, 87] },
  fluegelschlag: { bpm: 104, schlaege: 4, pegel: 1.35, flaeche: .45, nach: 1, glocken: 0,
    akkorde: [[48, 55, 60, 64, 67], [43, 55, 59, 62, 67], [45, 57, 60, 64, 69], [41, 57, 60, 65, 69]],
    kick: 'x..ox...', klatsch: '..x...x.', hut: '.o.x.o.x', bass: '0..00.0.', stab: 'x..x..o.', leiter: [79, 84],
    melodie: [[76, 0, 79, 0, 76, 74, 0, 72], [74, 0, 0, 79, 0, 74, 71, 0], [72, 0, 76, 0, 81, 79, 0, 76], [77, 0, 76, 0, 72, 0, 0, 0], [76, 0, 79, 0, 84, 83, 0, 79], [79, 0, 0, 74, 0, 79, 83, 0], [81, 0, 79, 0, 76, 0, 72, 0], [74, 0, 72, 0, 0, 0, 0, 0]] },
  neonfalter: { bpm: 112, schlaege: 4, pegel: 1, flaeche: .55, nach: 1, glocken: 0,
    akkorde: [[45, 57, 60, 64, 69], [41, 57, 60, 65, 69], [48, 55, 60, 64, 67], [43, 55, 59, 62, 67]],
    kick: 'x.x.x.x.', klatsch: '..o...o.', hut: '.x.x.x.x', bass: '00000000', oktave: '.x.x.x.x', zupf: '13243142', leiter: [81, 88],
    melodie: [[], [], [], [], [81, 0, 0, 76, 0, 0, 79, 0], [77, 0, 0, 76, 0, 0, 72, 0], [79, 0, 0, 76, 0, 0, 74, 0], [74, 0, 0, 0, 71, 0, 74, 0]] },
  sommerwiese: { bpm: 100, schlaege: 4, pegel: 1.35, flaeche: .4, nach: 1, glocken: .1,
    akkorde: [[50, 57, 62, 66, 69], [47, 59, 62, 66, 71], [43, 55, 59, 62, 71], [45, 57, 61, 64, 69]],
    kick: 'x.x.x.x.', klatsch: '......o.', hut: '.x.x.x.x', wisch: 'oooooooo', bass: '0..0..0.', zupf: '3.42.3.1', leiter: [86, 90, 93],
    melodie: [[78, 0, 0, 81, 0, 0, 78, 0], [74, 0, 0, 78, 0, 0, 0, 0], [79, 0, 0, 78, 0, 0, 74, 0], [76, 0, 0, 0, 0, 0, 0, 0]] },
  lagerfeuer: { bpm: 176, schlaege: 8, pegel: 1.6, flaeche: .3, nach: 1.5, glocken: 0,
    akkorde: [[43, 55, 59, 62], [50, 57, 62, 66], [40, 55, 59, 64], [48, 55, 60, 64]],
    griffe: [[43, 47, 50, 55, 59, 67], [50, 57, 62, 66], [40, 47, 52, 55, 59, 64], [48, 52, 55, 60, 64]],
    schlag: 'x...x.xo.ox.x.xo', kick: 'x.......x.......', klopf: '....x.......x...', bass: '0.......0.....0.', leiter: [79, 83],
    melodie: [[], [], [], [], [0, 0, 71, 0, 74, 0, 0, 76, 0, 0, 74, 0, 0, 0, 0, 0], [0, 0, 69, 0, 74, 0, 0, 78, 0, 0, 76, 0, 74, 0, 0, 0], [0, 0, 71, 0, 76, 0, 0, 79, 0, 0, 78, 0, 0, 0, 76, 0], [74, 0, 0, 0, 72, 0, 0, 0, 0, 0, 67, 0, 0, 0, 0, 0]] },
  rueckenwind: { bpm: 116, schlaege: 4, pegel: 1.3, flaeche: .3, nach: 1, glocken: 0,
    akkorde: [[50, 57, 62, 66], [45, 57, 61, 64], [47, 59, 62, 66], [43, 55, 59, 62]],
    griffe: [[50, 57, 62, 66], [45, 52, 57, 61, 64], [47, 54, 59, 62, 66], [43, 47, 50, 55, 59, 67]],
    schlag: 'x.xo.oxo', kick: 'x.x.x.x.', klatsch: '..x...x.', schelle: '.o.o.o.o', bass: '0..0..0.', leiter: [86, 90],
    melodie: [[78, 0, 81, 0, 0, 78, 76, 0], [76, 0, 0, 73, 0, 76, 0, 0], [74, 0, 78, 0, 0, 83, 81, 0], [79, 0, 78, 0, 74, 0, 0, 0], [81, 0, 0, 81, 83, 0, 81, 0], [76, 0, 81, 0, 0, 0, 0, 0], [78, 0, 0, 74, 0, 78, 0, 0], [79, 0, 0, 0, 76, 0, 0, 0], [], [], [], []] },
  barfuss: { bpm: 196, schlaege: 8, pegel: 1.6, flaeche: .25, nach: 1.5, glocken: 0,
    akkorde: [[40, 55, 59, 64], [48, 55, 60, 64], [43, 55, 59, 62], [50, 57, 62, 66]],
    griffe: [[40, 47, 52, 55, 59, 64], [48, 52, 55, 60, 64], [43, 50, 55, 59, 67], [50, 57, 62, 66, 69]],
    picken: '0..3..2.4..3..1.', kick: 'x.....x...x.....', klopf: '...o....o....o.o', klatsch: '....x.......x...', bass: '0.....0...0.....', leiter: [79, 83],
    melodie: [[], [], [], [], [76, 0, 0, 79, 0, 0, 76, 0, 0, 0, 74, 0, 76, 0, 0, 0], [0, 0, 0, 0, 72, 0, 74, 0, 76, 0, 0, 0, 0, 0, 0, 0], [74, 0, 0, 79, 0, 0, 74, 0, 0, 0, 71, 0, 74, 0, 0, 0], [0, 0, 0, 0, 69, 0, 71, 0, 74, 0, 0, 0, 0, 0, 0, 0]] },
  fensterlicht: { bpm: 72, schlaege: 4, pegel: 1.4, flaeche: .6, nach: 2, glocken: .1,
    akkorde: [[48, 55, 60, 64], [43, 55, 59, 62], [45, 57, 60, 64], [41, 57, 60, 65]],
    griffe: [[48, 52, 55, 60, 64], [43, 50, 55, 59, 62], [45, 52, 57, 60, 64], [41, 48, 53, 57, 60]],
    picken: '02413142', klopf: '..o...o.', bass: '0.......', leiter: [84, 88, 91],
    melodie: [[], [], [], [], [79, 0, 0, 0, 76, 0, 74, 0], [74, 0, 0, 0, 0, 0, 71, 0], [72, 0, 0, 76, 0, 0, 81, 0], [79, 0, 0, 77, 0, 0, 0, 0], [84, 0, 0, 0, 83, 0, 79, 0], [79, 0, 0, 0, 0, 0, 74, 0], [76, 0, 0, 74, 0, 0, 72, 0], [72, 0, 0, 0, 0, 0, 0, 0]] },
  winterglanz: { bpm: 84, schlaege: 4, pegel: 1.1, flaeche: .7, nach: 2, glocken: .5,
    akkorde: [[41, 57, 60, 65, 69], [38, 57, 62, 65, 69], [46, 58, 62, 65, 70], [48, 55, 60, 64, 70]],
    kick: 'o...o...', schelle: 'xoxoxoxo', bass: '0...0...', zupf: '1.2.3.2.', leiter: [77, 81, 84, 86, 89],
    melodie: [[84, 0, 81, 0, 77, 0, 81, 0], [86, 0, 0, 0, 81, 0, 0, 0], [82, 0, 86, 0, 89, 0, 86, 0], [84, 0, 0, 0, 0, 0, 0, 0]] }
}
// Kleine Handylautsprecher geben kaum Bass wieder, dort muss die Musik kräftiger sein.
const klangLautstaerke = stufe => Math.min(1, .04 * Math.min(10, Math.max(1, +stufe || 3)) * (matchMedia('(pointer: coarse)').matches ? 5 : 1))
// iPhone: Als Wiedergabe angemeldet, ist die Musik auch bei eingeschaltetem Stummschalter zu hören.
const klangSitzung = an => { try { if (navigator.audioSession) navigator.audioSession.type = an ? 'playback' : 'auto' } catch {} }

/** takt() plant einen Akkord ab Zeit t und gibt dessen Dauer zurück. verwandlung 0 = Raupe (dunkel) bis 3 = Schmetterling (hell). */
function klangwerk(ac) {
  const hz = n => 440 * 2 ** ((n - 69) / 12), regler = (v, ziel) => { const g = ac.createGain(); g.gain.value = v; g.connect(ziel); return g }
  const filter = (type, f, ziel) => { const b = ac.createBiquadFilter(); b.type = type; b.frequency.value = f; b.connect(ziel); return b }
  const aus = regler(0, ac.destination), grenze = ac.createDynamicsCompressor(); grenze.threshold.value = -16; grenze.connect(aus)
  const raum = ac.createConvolver(), L = ac.sampleRate * 4, hall = ac.createBuffer(2, L, ac.sampleRate)
  for (let c = 0; c < 2; c++) { const d = hall.getChannelData(c); for (let i = 0; i < L; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / L) ** 3 }
  raum.buffer = hall; raum.connect(regler(.5, grenze))
  const rauschen = ac.createBuffer(1, ac.sampleRate / 4, ac.sampleRate); { const d = rauschen.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1 }
  const ton = (form, f, cent, start, ende, wohin) => { const o = ac.createOscillator(); o.type = form; o.frequency.value = f; o.detune.value = cent; o.connect(wohin); o.start(start); o.stop(ende) }
  // Gitarrensaite nach Karplus und Strong: ein kurzes Rauschen kreist in der Länge einer Schwingung und wird dabei immer weicher.
  const saiten = new Map(), saite = n => {
    if (!saiten.has(n)) {
      const N = Math.floor(ac.sampleRate / hz(n)), b = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate), d = b.getChannelData(0); let y = 0, mitte = 0, max = 0
      for (let i = 0; i <= N; i++) { y += .45 * (Math.random() * 2 - 1 - y); d[i] = y; mitte += y / (N + 1) }
      for (let i = 0; i <= N; i++) { d[i] -= mitte; max = Math.max(max, Math.abs(d[i])) }
      for (let i = 0; i <= N; i++) d[i] /= max
      for (let i = N + 1; i < d.length; i++) d[i] = .498 * (d[i - N] + d[i - N - 1])
      saiten.set(n, [b, hz(n) * (N + .5) / ac.sampleRate])
    }
    return saiten.get(n)
  }
  let nr = 0, zuletzt
  return {
    aus,
    takt(t, verwandlung, name) {
      const k = KLAENGE[name] ?? KLAENGE.verwandlung; if (zuletzt !== k) { zuletzt = k; nr = 0 }
      const hell = verwandlung / 3, noten = (verwandlung >= 1.5 && k.hell || k.akkorde)[nr % k.akkorde.length], achtel = 30 / k.bpm, schritte = k.schlaege * 2, dauer = achtel * schritte, ende = t + dauer + (k.nach ?? 4)
      const summe = regler(k.pegel, grenze), nass = regler(k.pegel, raum)
      const huelle = (a, laut, an, lang, wohin) => { const g = regler(0, wohin); g.gain.setValueAtTime(0, a); g.gain.linearRampToValueAtTime(laut, a + an); g.gain.exponentialRampToValueAtTime(.0001, a + lang); return g }
      const geraeusch = (type, f) => { const b = filter(type, f, summe); return (a, laut, an, lang) => { const q = ac.createBufferSource(); q.buffer = rauschen; q.connect(huelle(a, laut, an, lang, b)); q.start(a) } }
      const wisch = geraeusch('bandpass', 6500), hut = geraeusch('highpass', 8500), klatsch = geraeusch('bandpass', 1900), schelle = geraeusch('bandpass', 10500)
      const zart = filter('lowpass', 1500 + 900 * hell, regler(.7, summe)); zart.connect(regler(.5, nass))
      const tief = filter('lowpass', 420, summe)
      const zeichen = (muster, i) => muster?.[i % muster.length] ?? '.', wucht = c => c === 'x' ? 1 : c === 'o' ? .55 : 0

      // Fläche
      const lp = filter('lowpass', 500, regler(.7, summe)), dkl = k.dunkler ?? 1; lp.connect(regler(.6, nass))
      lp.frequency.setValueAtTime((350 + 500 * hell) * dkl, t); lp.frequency.linearRampToValueAtTime((800 + 1500 * hell) * dkl, t + dauer * .6); lp.frequency.linearRampToValueAtTime((350 + 400 * hell) * dkl, ende)
      noten.forEach((n, i) => {
        const g = regler(0, lp), lang = k.schlaege > 4, a = t + (lang ? i * .2 : 0), laut = (i ? .042 : .075) * k.flaeche
        g.gain.setValueAtTime(0, a); g.gain.linearRampToValueAtTime(laut, a + (lang ? 2.4 : .5)); g.gain.setValueAtTime(laut, t + dauer - (lang ? .5 : .1)); g.gain.linearRampToValueAtTime(0, ende)
        ton('triangle', hz(n), -6, a, ende, g); ton(i ? 'sawtooth' : 'triangle', hz(n), 7, a, ende, g)
      })
      const holz = filter('lowpass', 3200 + 1200 * hell, regler(.8, summe)); holz.connect(regler(.3, nass))
      const zupfe = (n, a, laut, lang) => { const [b, tempo] = saite(n), q = ac.createBufferSource(); q.buffer = b; q.playbackRate.value = tempo; q.connect(huelle(a, laut, .003, lang, holz)); q.start(a); q.stop(a + lang) }
      const griff = k.griffe?.[nr % k.griffe.length], klopf = k.klopf && geraeusch('lowpass', 420)
      // Angeschlagener Ton: gezupft oder als E-Piano mit kurzem Glockenanteil
      const taste = (n, a, laut, lang) => {
        if (griff) return zupfe(n, a, laut * 3, lang * 1.8)
        ton(k.piano ? 'sine' : 'triangle', hz(n), 0, a, a + lang + .05, huelle(a, laut, .012, lang, zart))
        if (k.piano) { ton('sine', hz(n + 12), 4, a, a + lang * .7, huelle(a, laut * .3, .01, lang * .65, zart)); ton('sine', hz(n) * 7, 0, a, a + .2, huelle(a, laut * .09, .004, .18, zart)) }
      }
      const klick = geraeusch('bandpass', 2600)
      const melodie = k.melodie?.[nr % k.melodie.length] ?? []
      for (let i = 0; i < schritte; i++) {
        const a = t + (i + (i % 2 ? k.swing ?? 0 : 0)) * achtel; let w, z
        if (w = wucht(zeichen(k.kick, i))) { const o = ac.createOscillator(); o.frequency.setValueAtTime(130, a); o.frequency.exponentialRampToValueAtTime(58, a + .12); o.connect(huelle(a, .18 * w, .012, .45, summe)); o.start(a); o.stop(a + .5) }
        if (w = wucht(zeichen(k.wisch, i))) wisch(a, .035 * w, .03, .16)
        if (w = wucht(zeichen(k.hut, i))) hut(a, .022 * w, .004, .07)
        if (w = wucht(zeichen(k.klatsch, i))) klatsch(a, .1 * w, .004, .17)
        if (w = wucht(zeichen(k.klopf, i))) klopf(a, .3 * w, .003, .12)
        if (griff && (w = zeichen(k.schlag, i)) !== '.') (w === 'x' ? griff : griff.slice(-3).reverse()).forEach((n, s) => zupfe(n, a + s * .011, w === 'x' ? .075 : .05, 1.5))
        if (griff && (z = zeichen(k.picken, i)) !== '.') zupfe(griff[z % griff.length], a, i % 4 ? .11 : .15, 1.9)
        if (w = wucht(zeichen(k.klick, i))) klick(a, .05 * w, .002, .05)
        if (w = wucht(zeichen(k.schelle, i))) schelle(a, .03 * w, .004, .12)
        if ((z = zeichen(k.bass, i)) !== '.') { const f = hz(noten[z] + (noten[z] < 40 ? 12 : noten[z] > 52 ? -12 : 0) + (zeichen(k.oktave, i) === 'x' ? 12 : 0)), g = huelle(a, .1, .015, achtel * 1.5, tief); ton('sawtooth', f, 0, a, a + achtel * 1.6, g); ton('triangle', f, 0, a, a + achtel * 1.6, g) }
        if ((z = zeichen(k.zupf, i)) !== '.') taste(noten[z % noten.length] + 12, a, i % 4 ? .035 : .05, .85)
        if (w = wucht(zeichen(k.stab, i))) for (const n of noten.slice(1)) taste(n, a, .028 * w, k.piano ? .9 : .6)
        if (z = melodie[i]) { taste(z, a, .06, .9); ton('sine', hz(z + 12), 0, a, a + .5, huelle(a, .012, .01, .45, zart)) }
      }
      // Glöckchen, zufällig auf das Achtelraster verteilt. Bei kurzen Akkorden ist glocken die Häufigkeit.
      const anzahl = k.schlaege > 4 ? Math.round(1 + verwandlung * k.glocken) : Math.random() < k.glocken ? 1 : 0
      for (let i = 0; i < anzahl; i++) {
        const a = t + Math.floor((i + Math.random()) * schritte / anzahl) * achtel, n = hz(k.leiter[Math.random() * k.leiter.length | 0]), seite = ac.createStereoPanner()
        seite.pan.value = Math.random() * 1.4 - .7; seite.connect(regler(.5, summe)); seite.connect(regler(.9, nass))
        for (const [mal, laut, lang] of [[1, .045, 3], [2.76, .012, 1.2]]) ton('sine', n * mal, 0, a, a + lang, huelle(a, laut, .02, lang, seite))
      }
      nr++
      return dauer
    }
  }
}
