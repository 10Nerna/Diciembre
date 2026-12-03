const cfg = window.CALENDAR
const params = new URLSearchParams(location.search)
const STORE = 'advent-opened-' + (cfg.year ?? 'x')
const DEFAULT_COVER = 'assets/cover-default.svg'

const THEMES = {
  hearts: { emoji: ['❤️', '💗', '💕'], dir: 'rise' },
  stars: { emoji: ['✨', '⭐', '🌟'], dir: 'rise' },
  snow: { emoji: ['❄'], dir: 'fall' },
  sunset: { emoji: ['✨', '🕊️'], dir: 'rise' },
  cozy: { emoji: ['☕', '🍪', '🕯️'], dir: 'rise' },
  none: { emoji: [], dir: 'rise' },
}

/* ---------- utilidades ---------- */
const el = (tag, cls, text) => {
  const e = document.createElement(tag)
  if (cls) e.className = cls
  if (text != null) e.textContent = text
  return e
}

const readOpened = () => {
  try {
    return JSON.parse(localStorage.getItem(STORE)) ?? []
  } catch {
    return []
  }
}
// En modo prueba (?preview o ?day) no se guarda nada, para no "ensuciar" el navegador
const previewing = params.has('preview') || params.has('day')
const saveOpened = (day) => {
  if (previewing) return
  try {
    const s = new Set(readOpened())
    s.add(day)
    localStorage.setItem(STORE, JSON.stringify([...s]))
  } catch {}
}

// ?preview=all  -> desbloquea todo para probar
// ?day=12       -> simula que hoy es 12 de diciembre
function isUnlocked(day) {
  if (params.get('preview') === 'all') return true
  const fake = Number(params.get('day'))
  if (fake) return fake >= day
  const year = cfg.year ?? new Date().getFullYear()
  return new Date() >= new Date(year, 11, day, 0, 0, 0)
}

function seededOrder(n, seed) {
  let s = seed >>> 0
  const rnd = () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 2 ** 32
  const a = Array.from({ length: n }, (_, i) => i + 1)
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function youtubeId(u) {
  return (u.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/) || [])[1]
}

function spotifyEmbed(u) {
  const url = new URL(u)
  let path = url.pathname.replace(/^\/intl-[a-z-]+/i, '')
  if (!path.startsWith('/embed')) path = '/embed' + path
  return 'https://open.spotify.com' + path + '?utm_source=generator'
}

/* ---------- bloques de contenido ---------- */
const renderers = {
  photo(b) {
    const w = el('div', 'polaroid')
    const img = el('img')
    img.src = b.src
    img.alt = b.caption || ''
    w.append(img)
    if (b.caption) w.append(el('div', 'cap', b.caption))
    return w
  },

  gallery(b) {
    const imgs = b.images.map((i) => (typeof i === 'string' ? { src: i } : i))
    let idx = 0
    const w = el('div', 'polaroid gallery')
    const img = el('img')
    const cap = el('div', 'cap')
    const nav = el('div', 'gallery-nav')
    const prev = el('button', null, '‹')
    const next = el('button', null, '›')
    const count = el('span')
    const show = () => {
      img.src = imgs[idx].src
      cap.textContent = imgs[idx].caption || ''
      count.textContent = `${idx + 1} / ${imgs.length}`
    }
    prev.onclick = () => ((idx = (idx - 1 + imgs.length) % imgs.length), show())
    next.onclick = () => ((idx = (idx + 1) % imgs.length), show())
    nav.append(prev, count, next)
    w.append(img, cap, nav)
    show()
    return w
  },

  letter(b) {
    const w = el('div', 'letter')
    if (b.title) w.append(el('h2', null, b.title))
    ;(b.text || '').split('\n\n').forEach((p) => w.append(el('p', null, p)))
    if (b.sign) w.append(el('p', 'sign', b.sign))
    return w
  },

  coupon(b) {
    const w = el('div', 'coupon')
    w.append(el('div', 'coupon-tag', b.tag || 'CUPÓN'))
    w.append(el('h2', null, b.title))
    if (b.text) w.append(el('p', null, b.text))
    if (b.phrase) {
      w.append(el('p', 'coupon-how', b.how || 'Para canjearlo, escríbeme por WhatsApp:'))
      w.append(el('div', 'coupon-phrase', b.phrase))
    }
    if (b.valid) w.append(el('div', 'coupon-valid', b.valid))
    return w
  },

  video(b) {
    const w = el('div', 'video')
    const yt = b.youtube && youtubeId(b.youtube)
    const drive = b.drive && (b.drive.match(/\/d\/([\w-]+)/) || [])[1]

    if (drive) {
      const f = el('iframe')
      f.src = `https://drive.google.com/file/d/${drive}/preview`
      f.title = b.caption || 'Video de Google Drive'
      f.loading = 'lazy'
      f.referrerPolicy = 'strict-origin-when-cross-origin'
      f.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture'
      f.allowFullscreen = true
      w.append(f)

      // Enlace alternativo por si el reproductor integrado de Drive falla en móviles.
      const fallback = el('a', 'video-fallback', 'Si no se ve bien, ábrelo aquí ↗')
      fallback.href = `https://drive.google.com/file/d/${drive}/view`
      fallback.target = '_blank'
      fallback.rel = 'noopener noreferrer'

      const box = el('div', 'video-box')
      box.append(w, fallback)
      if (b.caption) box.append(el('div', 'block-caption', b.caption))
      return box
    } else if (yt) {
      const f = el('iframe')
      f.src = `https://www.youtube-nocookie.com/embed/${yt}?rel=0`
      f.title = b.caption || 'Video de YouTube'
      f.loading = 'lazy'
      f.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen'
      f.allowFullscreen = true
      w.append(f)
    } else {
      const v = el('video')
      v.src = b.src
      v.controls = true
      v.playsInline = true
      v.preload = 'metadata'
      if (b.poster) v.poster = b.poster
      w.append(v)
    }

    if (!b.caption) return w
    const box = el('div', 'video-box')
    box.append(w, el('div', 'block-caption', b.caption))
    return box
  },

  spotify(b) {
    const w = el('div', 'spotify')
    const f = el('iframe')
    f.src = spotifyEmbed(b.url)
    f.loading = 'lazy'
    f.allow = 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture'
    f.style.height = /\/(playlist|album)\//.test(b.url) && !b.compact ? '352px' : '152px'
    w.append(f)
    if (b.caption) w.append(el('div', 'block-caption', b.caption))
    return w
  },
}

function entryBlocks(entry) {
  if (entry.blocks) return entry.blocks
  const { day, theme, cover, title, ...block } = entry
  return [block]
}

function coverOf(entry) {
  if (entry.cover) return entry.cover
  const photo = entryBlocks(entry).find((b) => b.type === 'photo')
  return photo?.src || DEFAULT_COVER
}

/* ---------- overlay (equivale al "highlight" del original) ---------- */
function makeFloaters(theme) {
  const t = THEMES[theme] || THEMES.snow
  const box = el('div', 'floaters')
  const n = t.emoji.length ? 28 : 0
  for (let i = 0; i < n; i++) {
    const f = el('span', 'floater ' + t.dir, t.emoji[i % t.emoji.length])
    f.style.setProperty('--x', Math.random() * 100 + '%')
    f.style.setProperty('--dur', 7 + Math.random() * 8 + 's')
    f.style.setProperty('--delay', -Math.random() * 15 + 's')
    f.style.setProperty('--s', 0.6 + Math.random() * 0.9)
    f.style.setProperty('--drift', Math.random() * 2 - 1)
    f.style.setProperty('--rot', Math.random() * 0.6 - 0.3)
    box.append(f)
  }
  return box
}

function createGhosts(amount, prefix = '') {
  const out = []
  for (let i = 0; i < amount; i++) {
    const a = el('div', [prefix, 'part-a'].filter(Boolean).join('-'))
    const b = el('div', [prefix, 'part-b'].filter(Boolean).join('-'))
    const g = el('div', [prefix, 'ghost-' + i].filter(Boolean).join('-'))
    g.append(a, b)
    out.push(g)
  }
  return out
}

function openHighlight(entry, originEl) {
  if (document.querySelector('.highlight')) return
  const theme = entry.theme || 'hearts'
  const hl = el('div', `highlight theme-${theme}`)
  hl.id = 'highlight-day-' + entry.day
  const r = originEl.getBoundingClientRect()
  hl.style.transformOrigin = `${r.left + r.width / 2}px ${r.top + r.height / 2}px`

  const wrapper = el('div', 'img-wrapper')
  const memory = el('div', 'memory')
  if (entry.title) memory.append(el('h2', 'memory-title', entry.title))
  entryBlocks(entry).forEach((b) => {
    const r = renderers[b.type]
    if (r) memory.append(r(b))
  })
  wrapper.append(memory, ...createGhosts(4, 'inner'))

  const close = el('button', 'close', '✕')
  close.title = 'Cerrar'

  hl.append(makeFloaters(theme), wrapper, ...createGhosts(6), close)

  const shut = () => {
    document.removeEventListener('keydown', onKey)
    hl.classList.remove('pop-in')
    hl.classList.add('pop-out')
    hl.addEventListener('animationend', () => hl.remove(), { once: true })
  }
  const onKey = (e) => e.key === 'Escape' && shut()
  document.addEventListener('keydown', onKey)
  close.addEventListener('click', shut)
  hl.addEventListener('click', (e) => e.target === hl && shut())

  document.body.prepend(hl)
  hl.classList.add('pop-in')
}

/* ---------- puertas ---------- */
function lockedDialog(day) {
  if (document.querySelector('dialog')) return
  const dialog = el('dialog', 'frosted pop-in')
  const p = el('p')
  const [pre, post] = cfg.lockedMessage.split('{day}')
  p.append(pre || '', el('span', 'date', String(day)), post || '')
  const btn = el('button', null, cfg.lockedButton || 'Vale')
  dialog.append(p, btn)
  const wrap = el('div')
  wrap.id = 'dialog-wrapper'
  wrap.append(dialog)
  const closeIt = () => wrap.remove()
  btn.addEventListener('click', closeIt)
  wrap.addEventListener('click', (e) => e.target === wrap && closeIt())
  document.body.append(wrap)
  dialog.show()
}

function buildCard(entry, opened) {
  const card = el('div', 'card')
  card.id = 'day-' + entry.day
  const fig = el('figure')
  const img = el('img')
  img.alt = `Día ${entry.day}`
  // El src se asigna solo al abrir: así no se descargan fotos de días bloqueados
  fig.append(img)
  const door = el('div', 'door')
  door.append(el('span', 'day', String(entry.day)))
  card.append(fig, door, el('div', 'day-overlay', String(entry.day)))

  const reveal = () => {
    if (!img.getAttribute('src')) img.src = coverOf(entry)
  }

  if (opened) {
    reveal()
    card.classList.add('open', 'instant')
    card.addEventListener('click', () => openHighlight(entry, card))
    return card
  }

  const onDoor = () => {
    if (!isUnlocked(entry.day)) return lockedDialog(entry.day)
    reveal()
    card.classList.add('open')
    card.removeEventListener('click', onDoor)
    saveOpened(entry.day)
    setTimeout(() => {
      card.addEventListener('click', () => openHighlight(entry, card))
      openHighlight(entry, card)
    }, 1300)
  }
  card.addEventListener('click', onDoor)
  return card
}

function build() {
  document.title = cfg.title
  document.getElementById('site-title').textContent = cfg.title

  const byDay = new Map(cfg.days.map((d) => [d.day, d]))
  const entryFor = (d) =>
    byDay.get(d) || {
      day: d,
      theme: 'snow',
      blocks: [{ type: 'letter', title: 'Pronto...', text: 'Este día todavía se está preparando con cariño.' }],
    }

  const order = cfg.shuffle ? seededOrder(24, cfg.shuffleSeed ?? 1) : Array.from({ length: 24 }, (_, i) => i + 1)
  // Solo cuenta como abierta si de verdad ya toca ese día (ignora datos viejos guardados)
  const opened = new Set(readOpened().filter(isUnlocked))
  const cal = document.getElementById('calendar')
  order.forEach((d) => cal.append(buildCard(entryFor(d), opened.has(d))))
}

/* ---------- nieve (igual que el original) ---------- */
function makeItSnow(amount = 100) {
  const proto = el('div', 'snowflake', '❄')
  const snow = el('div')
  snow.id = 'snow'
  for (let i = 0; i < amount; i++) {
    const f = proto.cloneNode(true)
    f.style.setProperty('--start-x', Math.floor(Math.random() * 100) + '%')
    f.style.setProperty('--speed', Math.random().toString())
    f.style.setProperty('--drift', (Math.random() * (Math.random() > 0.5 ? 1 : -1)).toString())
    f.style.setProperty('--opacity', (0.5 + Math.random() / 2).toString())
    f.style.setProperty('--rotation', Math.random().toString())
    f.style.setProperty('--scale-mod', (Math.random() / 2).toString())
    snow.append(f)
  }
  document.body.append(snow)
}

window.addEventListener('load', () => {
  build()
  makeItSnow()
  document.querySelector('#toggle-snow').addEventListener('mousedown', () => {
    document.getElementById('snow').classList.toggle('hide')
  })
})
