// ---------- Verwandlung im Hintergrund ----------
// Beim Scrollen zerspringt jedes Bild in Farbpunkte, die sich zum nächsten zusammensetzen.
const wesen = () => {
  const ende = new AbortController(), { signal } = ende
  const box = document.getElementById('wesen'), cv = box.firstElementChild, g = cv.getContext('2d')
  let ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches
  const SRC = ['1.svg', '2.svg', '3.svg', '4.webp'].map(f => 'static/metamorphose/' + f)
  const mode = box.dataset.stage, N = innerWidth < 760 ? 2600 : 6500, G = 200
  let imgs = [], pts = [], W, H, cx, cy, size, p = 0, ziel = 0, laeuft = false
  const laden = s => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = s })
  const punkte = img => {
    const c = document.createElement('canvas'); c.width = c.height = G
    const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0, G, G)
    const d = x.getImageData(0, 0, G, G).data, ok = []
    for (let i = 0; i < G * G; i++) if (d[i * 4 + 3] > 110) ok.push(i)
    return Array.from({ length: N }, () => { const i = ok[Math.random() * ok.length | 0]; return [(i % G) / G - .5, (i / G | 0) / G - .5, `rgb(${d[i * 4]},${d[i * 4 + 1]},${d[i * 4 + 2]})`] })
  }
  const wurf = Array.from({ length: N }, () => { const a = Math.random() * 6.283, r = .12 + Math.random() ** 2 * .75; return [Math.cos(a) * r, Math.sin(a) * r, 1 + Math.random() * 1.7] })
  const mass = () => {
    const dpr = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0)
    const schmal = W < 900; size = schmal ? Math.min(W * 1.15, H * .75) : mode === 'scroll' ? Math.min(W * .6, H * 1.02) : Math.min(W * .85, H * 1.25); cx = schmal ? W * .5 : W * (mode === 'scroll' ? .71 : .53); cy = H * (schmal ? .46 : .53)
  }
  const bild = (i, alpha, t) => {
    if (alpha <= .01) return
    g.globalAlpha = alpha; const im = imgs[i], x = cx - size / 2, y = cy - size / 2
    if (i === 3 && !ruhig) { // Flügelschlag: beide Hälften zur Körperachse hin stauchen
      const f = .83 + .17 * Math.cos(t / 620), h = im.width / 2, m = im.width * .5065, w = size * f, y2 = y + Math.sin(t / 620) * size * .012
      g.drawImage(im, 0, 0, m, im.height, cx - w * .5, y2, w * .5 + .6, size)
      g.drawImage(im, m, 0, im.width - m, im.height, cx, y2, w * (1 - m / im.width), size)
    } else g.drawImage(im, x, y, size, size)
  }
  const zeichne = t => {
    p += (ziel - p) * (ruhig ? 1 : .09); if (Math.abs(ziel - p) < .001) p = ziel
    g.globalAlpha = 1; g.clearRect(0, 0, W, H)
    const i = Math.min(2, Math.floor(p)), m = Math.max(0, Math.min(1, (p - i - .22) / .56))
    if (ruhig) { bild(m < .5 ? i : i + 1, 1, t) } else {
      bild(i, 1 - m * 5, t); bild(i + 1, (m - .8) * 5, t)
      if (m > 0 && m < 1) {
        const a = pts[i], b = pts[i + 1], e = m * m * (3 - 2 * m), k = Math.sin(Math.PI * m)
        g.globalAlpha = Math.min(1, m * 6, (1 - m) * 6)
        for (let j = 0; j < N; j++) { const A = a[j], B = b[j], w = wurf[j]; g.fillStyle = m < .5 ? A[2] : B[2]; const s = w[2] * (1 + k * .5)
          g.fillRect(cx + (A[0] + (B[0] - A[0]) * e + w[0] * k) * size, cy + (A[1] + (B[1] - A[1]) * e + w[1] * k) * size, s, s) }
      }
    }
    if (signal.aborted) return
    if (p !== ziel || (p > 2.7 && !ruhig && !document.hidden)) requestAnimationFrame(zeichne); else laeuft = false
  }
  const los = () => { if (!laeuft && imgs.length) { laeuft = true; requestAnimationFrame(zeichne) } }
  const scroll = () => { const max = document.documentElement.scrollHeight - innerHeight; ziel = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) * 3 : 3; los() }
  Promise.all(SRC.map(laden)).then(r => {
    if (signal.aborted) return
    imgs = r; mass()
    // Als lokale Datei geöffnet, dürfen Browser die Bildpunkte nicht lesen: dann nur überblenden.
    let einfach = false; if (!ruhig) try { pts = r.map(punkte) } catch { einfach = true }
    if (einfach) ruhig = true
    if (mode === 'scroll') { addEventListener('scroll', scroll, { passive: true, signal }); scroll(); p = ziel }
    else if (mode === 'schlupf') { p = 2; ziel = 2; zeichne(0); setTimeout(() => { ziel = 3; los() }, 700) }
    else { p = ziel = mode - 1; zeichne(0) }
    addEventListener('resize', () => { mass(); mode === 'scroll' ? scroll() : los() }, { signal })
    document.addEventListener('visibilitychange', los, { signal }); box.classList.add('da')
  }).catch(() => {})
  const v = document.querySelector('.film video')
  if (v && !ruhig) new IntersectionObserver(([e]) => e.isIntersecting ? v.play().catch(() => {}) : v.pause(), { threshold: .2 }).observe(v)
  return () => ende.abort()
}
let wesenEnde = wesen()
// ---------- Bedienung ----------
document.addEventListener('change', e => {
  const t = e.target
  if (t.matches('input[data-tier]')) {
    document.getElementById('preis').textContent = t.dataset.preis; document.getElementById('grund').textContent = t.dataset.grund
    const a = document.getElementById('aktion'); a.textContent = t.dataset.aktion; a.hidden = !t.dataset.aktion
    document.querySelectorAll('[data-flakon]').forEach(f => { f.hidden = f.dataset.flakon !== t.dataset.tier })
  }
  if (t.matches('[data-sofort], .filter select')) t.form.requestSubmit()
})
document.addEventListener('click', e => { if (e.target.closest('[data-drucken]')) print() })
document.addEventListener('submit', e => { if (e.target.matches('[data-einmal]')) { if (e.target.dataset.weg) e.preventDefault(); e.target.dataset.weg = 1 } })
addEventListener('pageshow', () => document.querySelectorAll('[data-weg]').forEach(f => delete f.dataset.weg))

// Bildergalerie: Vorschaubild antippen, großes Bild wechseln
document.addEventListener('click', e => {
  const a = e.target.closest('[data-bild]'); if (!a || e.metaKey || e.ctrlKey) return
  e.preventDefault(); const gross = document.querySelector('.buehne > img'); gross.src = a.href; gross.alt = a.firstElementChild.alt
  document.querySelectorAll('[data-bild]').forEach(x => x === a ? x.setAttribute('aria-current', 'true') : x.removeAttribute('aria-current'))
})
// Merken ohne Sprung an den Seitenanfang. Klappt das nicht, wird das Formular normal gesendet.
document.addEventListener('submit', async e => {
  const f = e.target; if (f.getAttribute('action') !== '/merken' || location.pathname === '/merkliste') return
  e.preventDefault(); const b = f.querySelector('button'); if (b.disabled) return
  b.disabled = true
  try {
    const r = await fetch('/merken', { method: 'POST', body: new URLSearchParams(new FormData(f)) }); if (!r.ok) throw 0
    const d = new DOMParser().parseFromString(await r.text(), 'text/html'), neu = d.querySelector(`form[action="/merken"] input[value="${f.elements.id.value}"]`).form.querySelector('button')
    b.replaceWith(neu); neu.focus(); document.querySelector('.werk').replaceWith(d.querySelector('.werk'))
  } catch { location.reload() }
})

// ---------- Seitenwechsel ohne Neuladen ----------
// Ein normales Neuladen würde die Musik abbrechen. Läuft sie, wird die nächste Seite geholt und nur der Inhalt getauscht.
let musikLaeuft = () => false, holt, offen = location.pathname + location.search
const gehe = async (url, { form, zurueck } = {}) => {
  if (!musikLaeuft() && !zurueck) return location.href = url
  holt?.abort(); const h = holt = new AbortController()
  try {
    const r = await fetch(url, { signal: h.signal, ...(form && { method: 'POST', body: new URLSearchParams(form) }) }), d = new DOMParser().parseFromString(await r.text(), 'text/html')
    if (h.signal.aborted) return
    const neu = d.querySelector('.musik'), z = new URL(r.url); if (!neu || !d.getElementById('wesen')) throw 0
    z.hash = new URL(url, location).hash; const bleibt = form && z.pathname + z.search === offen ? scrollY : 0
    if (!zurueck) { history.replaceState({ y: scrollY }, ''); history[z.href === location.href ? 'replaceState' : 'pushState']({ y: 0 }, '', z); history.scrollRestoration = 'manual' }
    const knopf = document.querySelector('.musik'); Object.assign(knopf.dataset, neu.dataset); knopf.hidden = neu.hidden
    wesenEnde(); neu.replaceWith(knopf); document.title = d.title; document.body.replaceChildren(...d.body.childNodes); offen = location.pathname + location.search
    wesenEnde = wesen(); dispatchEvent(new Event('seite'))
    const m = document.getElementById('inhalt'); m.tabIndex = -1; m.focus({ preventScroll: true })
    const anker = z.hash && document.getElementById(decodeURIComponent(z.hash.slice(1)))
    anker ? anker.scrollIntoView({ behavior: 'instant' }) : scrollTo({ top: zurueck ? history.state?.y ?? 0 : bleibt, behavior: 'instant' })
  } catch { if (!h.signal.aborted) zurueck ? location.reload() : location.href = form ? '/warenkorb' : url }
}
history.scrollRestoration = 'auto'
addEventListener('popstate', () => { if (location.pathname + location.search !== offen) gehe(location.href, { zurueck: true }) })
addEventListener('click', e => {
  const a = e.target.closest?.('a[href]'); if (!a || !musikLaeuft() || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target || a.hasAttribute('download')) return
  const u = new URL(a.href); if (u.origin !== location.origin || /\/(static|uploads|admin)(\/|$)/.test(u.pathname) || (u.hash && u.pathname + u.search === offen)) return
  e.preventDefault(); gehe(u.href)
})
addEventListener('submit', e => { // Warenkorb, Merkliste und Filter. Kasse und andere Formulare laden normal.
  const f = e.target, u = new URL(f.getAttribute('action') || location.href, location); if (e.defaultPrevented || !musikLaeuft()) return
  const d = new FormData(f, e.submitter)
  if (f.method === 'get') { e.preventDefault(); u.search = new URLSearchParams(d); gehe(u.href) }
  else if (/^\/(warenkorb(\/dazu)?|merken)$/.test(u.pathname)) { e.preventDefault(); gehe(u.href, { form: d }) }
})

// ---------- Musik ----------
// Die Klänge stehen in klang.js. Welcher heute läuft und wie laut, legt die Verwaltung fest (data-klang, data-laut am Knopf).
;(() => {
  const knopf = document.querySelector('.musik'); if (!knopf) return
  if (!window.AudioContext) return knopf.remove()
  let ac, werk, uhr, naechster = 0, pause
  const gewollt = () => { try { return sessionStorage.getItem('klang') === 'an' } catch { return false } }
  const merke = an => { try { an ? sessionStorage.setItem('klang', 'an') : sessionStorage.removeItem('klang') } catch {} }
  const spielt = () => knopf.getAttribute('aria-pressed') === 'true'
  musikLaeuft = spielt
  const stufe = () => { const s = document.getElementById('wesen').dataset.stage, max = document.documentElement.scrollHeight - innerHeight; return s === 'scroll' ? max > 0 ? Math.min(1, Math.max(0, scrollY / max)) * 3 : 3 : s === 'schlupf' ? 3 : s - 1 }
  const planen = () => { while (ac.currentTime > naechster - 1) { naechster = Math.max(naechster, ac.currentTime + .05); naechster += werk.takt(naechster, stufe(), knopf.dataset.klang) } }
  const blende = (v, s) => { const g = werk.aus.gain, t = ac.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(v, t + s) }
  const zeige = an => knopf.setAttribute('aria-pressed', String(an))
  const start = async () => {
    klangSitzung(true)
    if (!ac) { ac = new AudioContext(); werk = klangwerk(ac) }
    clearTimeout(pause); await ac.resume(); if (!gewollt() && !start.klick || document.hidden) return
    zeige(true); blende(klangLautstaerke(knopf.dataset.laut), 2); clearInterval(uhr); planen(); uhr = setInterval(planen, 400)
  }
  const stopp = () => { zeige(false); clearInterval(uhr); if (ac) { blende(0, .6); clearTimeout(pause); pause = setTimeout(() => { ac.suspend(); klangSitzung(false) }, 700) } }
  knopf.addEventListener('click', () => { start.klick = !spielt(); merke(start.klick); start.klick ? start() : stopp() })
  // Nach einem echten Neuladen weiterspielen. Sperrt der Browser das, geht es beim ersten Tippen weiter.
  const weiter = e => { if (gewollt() && !knopf.hidden && !spielt() && !document.hidden && !knopf.contains(e?.target)) start() }
  addEventListener('click', weiter); addEventListener('keydown', weiter); weiter()
  document.addEventListener('visibilitychange', () => { if (!document.hidden) weiter(); else if (spielt()) { zeige(false); clearInterval(uhr); ac.suspend() } })
  // Sofort auf einen anderen Klang umblenden, statt den laufenden Akkord abzuwarten
  addEventListener('klang', () => {
    if (!spielt()) return
    const alt = werk; blende(0, .5); setTimeout(() => alt.aus.disconnect(), 600)
    werk = klangwerk(ac); naechster = 0; planen(); blende(klangLautstaerke(knopf.dataset.laut), 1)
  })
  addEventListener('seite', () => { if (spielt()) knopf.hidden ? stopp() : blende(klangLautstaerke(knopf.dataset.laut), 1) })
  addEventListener('pageshow', e => { if (e.persisted) gewollt() ? weiter() : spielt() && stopp() })
})()

// ---------- Nur Vorschau: Merkliste und Warenkorb im Speicher dieses Browsers ----------
// Alle Zeilen und Kacheln liegen fertig vom echten Shop in <template id="vorlage">, hier wird nur ausgewählt und gerechnet.
;(() => {
  const notfall = {}, $ = (s, w = document) => w.querySelector(s)
  let haupt, vorlage, leer
  // Musik zum Probehören, gilt bis der Tab geschlossen wird
  let klang; try { klang = sessionStorage.getItem('mindexplosion-klang') } catch {}
  const musik = () => { const k = $('.musik'), w = $('#vorschau-klang'); if (!k) return w.parentElement.remove(); if (klang && KLAENGE[klang]) { k.dataset.klang = w.value = klang; k.hidden = false } }
  document.addEventListener('change', e => {
    if (e.target.id !== 'vorschau-klang' || !e.target.value) return
    klang = e.target.value; try { sessionStorage.setItem('mindexplosion-klang', klang) } catch {}
    musik(); const k = $('.musik'); k.ariaPressed === 'true' ? dispatchEvent(new Event('klang')) : k.click()
  })
  const neueSeite = () => { musik(); haupt = $('#inhalt > section'); vorlage = $('#vorlage'); leer = haupt.innerHTML; alles() }
  const lesen = k => { try { const x = JSON.parse(localStorage.getItem('mindexplosion-' + k)); return Array.isArray(x) ? x : [] } catch { return notfall[k] ?? [] } }
  const schreiben = (k, x) => { notfall[k] = x; try { localStorage.setItem('mindexplosion-' + k, JSON.stringify(x)) } catch {} }
  const merk = () => new Set(lesen('merk')), korb = () => new Map(lesen('korb').filter(p => Array.isArray(p) && p[1] > 0))
  const euro = c => new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' }).format(c / 100)
  const ziel = (f, z) => f.dataset.ziel === z

  const kopf = () => {
    const n = [...korb().values()].reduce((a, b) => a + b, 0)
    document.querySelectorAll('.werk a').forEach((a, i) => {
      const z = i ? n : merk().size; a.ariaLabel = `${i ? 'Warenkorb' : 'Merkliste'}, ${z} Artikel`
      $('i', a)?.remove(); if (z) a.append(Object.assign(document.createElement('i'), { textContent: z }))
    })
    $('.leiste a[href="warenkorb.html"]').lastChild.textContent = n ? `Korb (${n})` : 'Korb'
  }
  const herzen = () => document.querySelectorAll('form[data-ziel="/merken"]').forEach(f => {
    const an = merk().has(f.elements.id.value), b = $('button', f), t = $('span', b); b.ariaPressed = String(an)
    if (t) t.textContent = an ? 'Gemerkt' : 'Merken'
    else b.ariaLabel = b.ariaLabel.replace(/ (merken|von der Merkliste nehmen)$/, an ? ' von der Merkliste nehmen' : ' merken')
  })
  const auswahl = (sel, name, drin) => { // Kopie der Vorlage, nur mit den gewählten Einträgen
    const k = vorlage.content.cloneNode(true)
    k.querySelectorAll(sel).forEach(x => { if (!drin.has($(`[name=${name}]`, x).value)) x.remove() })
    return k
  }
  const merkseite = () => { const w = merk(), k = auswahl('.kachel', 'id', w); w.size && $('.kachel', k) ? haupt.replaceChildren(k) : haupt.innerHTML = leer }
  const korbseite = () => {
    const m = korb(), k = auswahl('.korb li', 'v', m); let zwischen = 0
    const zeilen = new Map([...k.querySelectorAll('.korb li')].map(li => [$('[name=v]', li).value, li]))
    if (!zeilen.size) return haupt.innerHTML = leer
    for (const [id, n] of m) {
      const li = zeilen.get(id); if (!li) continue
      const b = li.lastElementChild, summe = b.textContent.replace(/\D/g, '') * n
      zwischen += summe; b.textContent = euro(summe); $('select', li).value = n; $('.korb', k).append(li)
    }
    const { versand, frei } = vorlage.dataset, porto = +frei && zwischen >= +frei ? 0 : +versand, dd = k.querySelectorAll('.summe dd')
    dd[0].textContent = euro(zwischen); dd[1].textContent = porto ? euro(porto) : 'kostenlos'; dd[2].textContent = euro(zwischen + porto)
    const bf = $('.bisfrei', k)
    if (bf) {
      const fehlt = frei - zwischen, p = $('p', bf); $('progress', bf).value = Math.min(zwischen, frei); p.textContent = fehlt > 0 ? 'Noch ' : 'Dein Versand ist kostenlos.'
      if (fehlt > 0) p.append(Object.assign(document.createElement('strong'), { textContent: euro(fehlt) }), ' bis zum kostenlosen Versand')
    }
    haupt.replaceChildren(k)
  }
  const alles = () => {
    if (vorlage?.dataset.art === 'merk') merkseite()
    if (vorlage?.dataset.art === 'korb') korbseite()
    herzen(); kopf()
  }
  const sagen = t => { const h = $('#vorschau-hinweis'); h.textContent = t; h.scrollIntoView({ block: 'nearest' }) }

  document.addEventListener('submit', e => {
    const f = e.target; e.preventDefault(); e.stopImmediatePropagation()
    const d = new FormData(f, e.submitter)
    if (ziel(f, '/merken')) {
      const w = merk(), id = d.get('id'); w.delete(id) || w.add(id); schreiben('merk', [...w]); alles()
    } else if (ziel(f, '/warenkorb/dazu') || ziel(f, '/warenkorb')) {
      const m = korb(), id = d.get('v'), dazu = ziel(f, '/warenkorb/dazu'), n = Math.min(20, +d.get('n') + (dazu ? m.get(id) ?? 0 : 0))
      n > 0 ? m.set(id, n) : m.delete(id); schreiben('korb', [...m])
      if (dazu) return gehe('warenkorb.html')
      alles(); (n > 0 ? $(`.korb [name=v][value="${id}"]`)?.form.elements.n : $('.korb select, #inhalt .knopf'))?.focus()
    } else if (ziel(f, '/newsletter')) sagen('Das ist eine Vorschau. Zum Newsletter anmelden kann man sich erst im echten Shop.')
    else sagen('Das ist eine Vorschau. Suche und Formulare arbeiten erst im echten Shop.')
  }, true)
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-kasse]'); if (!a) return
    e.preventDefault(); if ($('#kasse-zu')) return
    a.insertAdjacentHTML('afterend', '<p class="meldung" id="kasse-zu" role="status">Die Kasse ist in der Vorschau noch geschlossen. Bestellen geht erst im echten Shop.</p>')
  })
  addEventListener('pageshow', e => { if (e.persisted) alles() }); addEventListener('storage', alles); addEventListener('seite', neueSeite)
  neueSeite()
})()
