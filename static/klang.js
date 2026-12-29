// Musik des Shops. Sie entsteht im Browser, es gibt keine Tondateien und keine fremden Aufnahmen.
// Jeder Klangteppich ist eine Beschreibung: Tempo, Akkorde (als MIDI-Noten) und Muster in Achteln.
// Muster: x = betont, o = leise, . = Pause. In zupf und bass stehen Ziffern für den Akkordton. pegel gleicht die Lautstärken an.
// hell: Akkorde für Seiten mit Puppe und Schmetterling. Ein neuer Klang braucht auch einen Eintrag in lib/musik.mjs.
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
      const melodie = k.melodie?.[nr % k.melodie.length] ?? []
      for (let i = 0; i < schritte; i++) {
        const a = t + (i + (i % 2 ? k.swing ?? 0 : 0)) * achtel; let w, z
        if (w = wucht(zeichen(k.kick, i))) { const o = ac.createOscillator(); o.frequency.setValueAtTime(130, a); o.frequency.exponentialRampToValueAtTime(58, a + .12); o.connect(huelle(a, .18 * w, .012, .45, summe)); o.start(a); o.stop(a + .5) }
        if (w = wucht(zeichen(k.wisch, i))) wisch(a, .035 * w, .03, .16)
        if (w = wucht(zeichen(k.hut, i))) hut(a, .022 * w, .004, .07)
        if (w = wucht(zeichen(k.klatsch, i))) klatsch(a, .1 * w, .004, .17)
        if (w = wucht(zeichen(k.schelle, i))) schelle(a, .03 * w, .004, .12)
        if ((z = zeichen(k.bass, i)) !== '.') { const f = hz(noten[z] + (noten[z] < 40 ? 12 : 0) + (zeichen(k.oktave, i) === 'x' ? 12 : 0)), g = huelle(a, .1, .015, achtel * 1.5, tief); ton('sawtooth', f, 0, a, a + achtel * 1.6, g); ton('triangle', f, 0, a, a + achtel * 1.6, g) }
        if ((z = zeichen(k.zupf, i)) !== '.') ton('triangle', hz(noten[z % noten.length] + 12), 0, a, a + .9, huelle(a, i % 4 ? .035 : .05, .015, .85, zart))
        if (w = wucht(zeichen(k.stab, i))) for (const n of noten.slice(1)) ton('triangle', hz(n), 0, a, a + .7, huelle(a, .028 * w, .01, .6, zart))
        if (z = melodie[i]) { ton('triangle', hz(z), 0, a, a + 1, huelle(a, .06, .012, .9, zart)); ton('sine', hz(z + 12), 0, a, a + .5, huelle(a, .012, .01, .45, zart)) }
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
