// The two pages that are drawn: Overview (tiles and charts) and Jobs (a table with search, filters and sorting).
(() => {
  const I = (d) => LINE(d, 16)
  const X = I('<path d="M7 7l10 10M17 7L7 17"/>'), DOWN = I('<path d="M6 9l6 6 6-6"/>'), PLUS = I('<path d="M12 5v14M5 12h14"/>')
  const EARLIER = I('<path d="M19 12H5M11 6l-6 6 6 6"/>'), LATER = I('<path d="M5 12h14M13 6l6 6-6 6"/>'), WIDTH = I('<path d="M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4"/>')
  const DOTS = '<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><g fill="currentColor"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></g></svg>'
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
  const plural = (n, one) => `${n} ${one}${n === 1 ? '' : 's'}`

  /* ---------- data (invented) ---------- */
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const ROOMS = [
    { name: 'Kitchen', fill: 'category-1', v: [3, 2, 3, 2, 3, 2, 1, 0, 3, 4, 3, 4] },
    { name: 'Outside', fill: 'category-2', v: [0, 0, 2, 3, 3, 3, 2, 0, 2, 3, 1, 1] },
    { name: 'Bathroom', fill: 'category-3', v: [2, 1, 2, 2, 1, 1, 1, 0, 2, 2, 1, 2] },
    { name: 'Other (3)', fill: 'category-other', v: [1, 2, 1, 1, 2, 1, 0, 0, 2, 1, 1, 2] },
  ]
  const DONE = MONTHS.map((_, i) => ROOMS.reduce((t, r) => t + r.v[i], 0))
  const PRESSURE = Array.from({ length: 51 }, (_, i) => +(i < 37 ? 1.92 - i * 0.024 + Math.sin(i * 1.7) * 0.03 : 1.88 - (i - 37) * 0.026 + Math.sin(i * 1.3) * 0.03).toFixed(2))
  const WEEK = (i) => { const d = new Date(Date.UTC(2026, 0, 5 + i * 7)); return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}` }
  const TODAY = '2026-12-27'
  const JOBS = [
    ['Descale the kettle', 'Kitchen', 3, '2026-12-22'], ['Test the smoke alarms', 'Hall', 1, '2026-12-28'],
    ['Clean the extractor filter', 'Kitchen', 2, '2026-12-30'], ['Bleed the radiators', 'Living room', 12, '2027-01-04'],
    ['Service the boiler', 'Loft', 12, '2027-01-12'], ['Clear the gutters', 'Outside', 6, '2027-01-16'],
    ['Replace the water filter', 'Kitchen', 6, '2027-01-19'], ['Reseal the shower', 'Bathroom', 12, '2027-01-23'],
    ['Oil the door hinges', 'Hall', 12, '2027-01-30'], ['Clean the shower head', 'Bathroom', 3, '2027-02-02'],
    ['Deep clean the oven', 'Kitchen', 6, '2027-02-06'], ['Check the roof tiles', 'Outside', 12, '2027-02-13'],
    ['Wash the curtains', 'Living room', 6, '2027-02-20'], ['Defrost the freezer', 'Kitchen', 12, '2027-02-27'],
    ['Sweep the chimney', 'Living room', 12, '2027-03-06'], ['Clean the washing machine', 'Bathroom', 3, '2027-03-09'],
    ['Paint the fence', 'Outside', 12, '2027-04-10'], ['Service the lawn mower', 'Outside', 12, '2027-04-17'],
    ['Check the loft insulation', 'Loft', 12, '2027-05-08'], ['Vacuum behind the fridge', 'Kitchen', 6, '2026-12-24', 1],
    ['Check the fire extinguisher', 'Hall', 12, '2026-12-21', 1], ['Unblock the bath drain', 'Bathroom', 3, '2026-12-18', 1],
    ['Tidy the shed', 'Outside', 6, '2026-12-12', 1],
  ].map(([job, room, every, due, done]) => ({ job, room, every, due, done: !!done }))
  const EVERY = { 1: 'Every month', 2: 'Every 2 months', 3: 'Every 3 months', 6: 'Every 6 months', 12: 'Every year' }
  const STATE = { late: 'Overdue', soon: 'Due this week', later: 'Later', done: 'Done' }
  const stateOf = (j) => j.done ? 'done' : j.due < TODAY ? 'late' : j.due <= '2027-01-02' ? 'soon' : 'later'
  const day = (iso) => `${+iso.slice(8)} ${MONTHS[+iso.slice(5, 7) - 1]}`

  /* ---------- charts ---------- */
  // Each chart gives its periods, its series and a sentence. draw() makes the marks, table() the same figures.
  const CHARTS = {
    month: (r, s) => ({ kind: 'bars', labels: MONTHS.slice(-r), unit: 'jobs', series: [{ name: 'Jobs done', v: DONE.slice(-r), fill: s.chart === 'b' ? 'brand-solid' : 'category-1' }], part: true }),
    room: (r) => ({ kind: 'bars', labels: MONTHS.slice(-r), unit: 'jobs', series: ROOMS.map((x) => ({ ...x, v: x.v.slice(-r) })), part: true }),
    boiler: (r, s) => { const n = r === 12 ? 51 : 13; return { kind: 'line', labels: Array.from({ length: n }, (_, i) => WEEK(51 - n + i)), unit: 'bar', digits: 2, min: 0.5, max: 2, step: 0.5, limit: [1, 'Too low under 1.0'], series: [{ name: 'Pressure', v: PRESSURE.slice(-n), fill: s.chart === 'b' ? 'brand-solid' : 'category-1' }] } },
  }
  const num = (v, c) => c.digits ? v.toFixed(c.digits) : String(v)
  const total = (c, i) => c.series.reduce((t, x) => t + x.v[i], 0)
  const legend = (c) => c.series.length < 2 ? '' : `<ul class="legend">${c.series.map((x) => `<li><i style="background:var(--${x.fill})"></i>${esc(x.name)} <b>${x.v.reduce((a, b) => a + b, 0)}</b></li>`).join('')}</ul>`
  const table = (c) => {
    const many = c.series.length > 1
    return `<div class="figures" tabindex="0" role="region" aria-label="The figures"><table><thead><tr><th scope="col">${c.kind === 'line' ? 'Week of' : 'Month'}</th>${c.series.map((x) => `<th scope="col">${esc(x.name)}</th>`).join('')}${many ? '<th scope="col">Total</th>' : ''}</tr></thead><tbody>${c.labels.map((l, i) => `<tr><th scope="row">${l}${c.part && i === c.labels.length - 1 ? ' (so far)' : ''}</th>${c.series.map((x) => `<td>${num(x.v[i], c)}</td>`).join('')}${many ? `<td>${total(c, i)}</td>` : ''}</tr>`).reverse().join('')}</tbody></table></div>`
  }
  const nice = (m) => { const step = [1, 2, 3, 5, 10, 20, 25, 50].find((x) => m / x <= 4) || 100; return [step, Math.ceil(m / step) * step] }
  // A column with a rounded top and a square foot.
  const column = (x, y, w, h, r, extra) => { const q = Math.min(r, h, w / 2); return `<path d="M${x} ${y + h}V${y + q}q0 ${-q} ${q} ${-q}h${w - 2 * q}q${q} 0 ${q} ${q}V${y + h}z" ${extra}/>` }

  const draw = (host, c, tip) => {
    const W = host.clientWidth, H = host.clientHeight
    if (!W || !H) return
    const n = c.labels.length, L = c.digits ? 30 : 24, R = c.kind === 'line' ? 8 : 0, T = 12, B = 24, slot = (W - L - R) / n
    const [step, top] = c.max ? [c.step, c.max] : nice(Math.max(...c.labels.map((_, i) => total(c, i))))
    const low = c.min || 0, y = (v) => T + (H - T - B) * (1 - (v - low) / (top - low)), x = (i) => L + slot * (i + 0.5)
    let g = ''
    for (let v = low; v <= top + 1e-9; v += step) g += `<line x1="${L}" x2="${W}" y1="${y(v)}" y2="${y(v)}" stroke="var(--${v === low ? 'control-border' : 'chart-grid'})"/><text x="0" y="${y(v) + 4}">${c.digits ? v.toFixed(1) : v}</text>`
    const every = Math.ceil((c.kind === 'line' ? 52 : 30) / slot)
    c.labels.forEach((l, i) => { if ((n - 1 - i) % every === 0) g += `<text x="${Math.min(x(i), W - 18)}" y="${H - 5}" text-anchor="middle">${l}</text>` })
    if (c.kind === 'bars') {
      const w = Math.min(32, slot * 0.68)
      c.labels.forEach((_, i) => {
        const last = c.part && i === n - 1, x0 = x(i) - w / 2
        if (!total(c, i)) { g += `<rect x="${x0}" y="${y(0) - 3}" width="${w}" height="3" fill="var(--control-border)"/>`; return }
        let at = 0
        const parts = c.series.filter((s) => s.v[i])
        parts.forEach((s, k) => {
          const y1 = y(at + s.v[i]), h = y(at) - y1 - (k ? 2 : 0), end = k === parts.length - 1, f = `var(--${s.fill})`
          g += last
            ? column(x0 + 1, y1 + 1, w - 2, h - 1, end ? 4 : 0, `fill="${f}" fill-opacity=".22" stroke="${f}" stroke-width="2"`)
            : column(x0, y1, w, h, end ? 4 : 0, `fill="${f}"`)
          at += s.v[i]
        })
      })
    } else {
      const [lim, word] = c.limit, s = c.series[0]
      g += `<line x1="${L}" x2="${W}" y1="${y(lim)}" y2="${y(lim)}" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="6 4"/><text x="${L + 4}" y="${y(lim) + 16}" class="say">${word}</text>`
      g += `<path d="${s.v.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join('')}" fill="none" stroke="var(--${s.fill})" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>`
      g += `<circle cx="${x(n - 1)}" cy="${y(s.v[n - 1])}" r="5.5" fill="var(--${s.fill})" stroke="var(--panel)" stroke-width="2"/><text x="${x(n - 1) - 4}" y="${y(s.v[n - 1]) + 22}" text-anchor="end" class="say">${num(s.v[n - 1], c)} bar</text>`
    }
    host.innerHTML = `<svg width="${W}" height="${H}" aria-hidden="true">${g}<rect class="band" y="${T}" height="${H - T - B}" width="${slot}" x="0" visibility="hidden"/></svg>`
    const band = host.querySelector('.band')
    let now = -1
    const show = (i) => {
      now = i
      if (i < 0) { band.setAttribute('visibility', 'hidden'); tip(null); return }
      band.setAttribute('x', L + slot * i); band.setAttribute('visibility', 'visible')
      const rows = [...c.series].reverse().filter((s) => s.v[i])
      const many = c.series.length > 1
      tip(host, x(i), T, `<b>${c.kind === 'line' ? 'Week of ' : ''}${c.labels[i]}${c.part && i === n - 1 ? ' (so far)' : ''}</b>${rows.length ? rows.map((s) => `<span><i style="background:var(--${s.fill})"></i>${esc(s.name)}<strong>${num(s.v[i], c)}${c.kind === 'line' ? ' bar' : ''}</strong></span>`).join('') : '<span>No jobs done</span>'}${many && rows.length ? `<span class="sum">Total<strong>${total(c, i)}</strong></span>` : ''}`)
    }
    const at = (e) => { const b = host.getBoundingClientRect(), k = b.width / W; return Math.max(0, Math.min(n - 1, Math.floor(((e.clientX - b.left) / k - L) / slot))) }
    host.onpointermove = (e) => { const i = at(e); if (i !== now) show(i) }
    host.onpointerleave = () => show(-1)
    host.onblur = () => show(-1)
    host.onkeydown = (e) => {
      const to = { ArrowRight: now < 0 ? 0 : now + 1, ArrowLeft: now < 0 ? n - 1 : now - 1, Home: 0, End: n - 1 }[e.key]
      if (to === undefined) return
      e.preventDefault(); show(Math.max(0, Math.min(n - 1, to)))
    }
    host.shut = () => { if (now < 0) return false; show(-1); return true }
  }
  // Places a tooltip or a panel over the app, in the app's own pixels even when the frame is scaled.
  const place = (root, from, box, dx, dy) => {
    const r = root.getBoundingClientRect(), f = from.getBoundingClientRect(), k = r.width / root.clientWidth
    box.style.left = `${Math.max(8, Math.min(root.clientWidth - box.offsetWidth - 8, (f.left - r.left) / k + dx))}px`
    box.style.top = `${Math.max(8, Math.min(root.clientHeight - box.offsetHeight - 8, (f.top - r.top) / k + dy))}px`
  }
  const tipFor = (root, layer) => (host, x, y, html) => {
    layer.querySelector('.tip')?.remove()
    if (!host) return
    const t = document.createElement('div'); t.className = 'tip'; t.innerHTML = html; layer.append(t)
    const right = x + 18 + t.offsetWidth < host.clientWidth
    place(root, host, t, right ? x + 18 : x - 18 - t.offsetWidth, y)
  }
  const sayChart = (t, c) => `${t.title}, ${t.about(c)}. Use the left and right arrow keys to read each ${c.kind === 'line' ? 'week' : 'month'}.`

  /* ---------- tiles ---------- */
  // w is the width in columns of four. A figure takes one or two, a chart two or four.
  const range = (c) => `${c.labels[0]} to ${c.labels.at(-1)} 2026${c.part ? ', December so far' : ''}`
  const TILES = [
    { id: 'late', title: 'Overdue', w: 1, figure: () => ['1', 'Descale the kettle, 22 Dec'] },
    { id: 'week', title: 'Due this week', w: 1, figure: () => ['2', 'The next one is on 28 Dec'] },
    { id: 'done', title: 'Done in December', w: 1, figure: () => ['9', '▲ 3 more than in November'] },
    { id: 'time', title: 'Done on time', w: 1, figure: () => ['86%', '70 of 81 jobs this year'] },
    { id: 'month', title: 'Jobs done each month', w: 2, chart: 'month', about: range },
    { id: 'room', title: 'Jobs done by room', w: 2, chart: 'room', about: range },
    { id: 'boiler', title: 'Boiler pressure', w: 2, chart: 'boiler', about: (c) => `every week, in bar, ${range(c)}` },
    { id: 'next', title: 'Next up', w: 2, list: () => JOBS.filter((j) => !j.done).slice(0, 5) },
  ]
  const tileOf = (id) => TILES.find((t) => t.id === id)
  const inside = (t, c, st) => t.figure
    ? (([v, note]) => `<p class="type-figure-large">${v}</p><p class="under">${note}</p>`)(t.figure())
    : t.list ? `<ul class="next">${t.list().map((j) => `<li><span>${j.job}</span><span class="dim">${day(j.due)}</span>${stateOf(j) === 'later' ? '' : `<span class="state ${stateOf(j)}">${STATE[stateOf(j)]}</span>`}</li>`).join('')}</ul>`
      : `${legend(c)}${st.tables.has(t.id) ? table(c) : `<div class="plot" tabindex="0" role="img" aria-label="${esc(sayChart(t, c))}"></div>`}<button type="button" class="link as-table" data-table="${t.id}">${st.tables.has(t.id) ? 'Show as a chart' : 'Show as a table'}</button>`

  const Overview = ({ root, body, float, s }) => {
    const start = () => TILES.map((t) => ({ id: t.id, w: t.w, off: false }))
    const st = { range: 12, edit: !!s.edit, tables: new Set(), tiles: start() }
    const tip = tipFor(root, float), modeA = s.arrange === 'a', small = () => root.clientWidth < 640
    const tools = (x, t, shown) => {
      const at = shown.indexOf(x), wide = x.w > t.w
      const b = (act, icon, word, no) => `<button type="button" class="tool" data-act="${act}" data-id="${x.id}" aria-label="${word}: ${t.title}" title="${word}" ${no ? 'aria-disabled="true"' : ''}>${icon}</button>`
      return `<div class="tools-bar">${b('earlier', EARLIER, 'Move earlier', at === 0)}${b('later', LATER, 'Move later', at === shown.length - 1)}${small() ? '' : b('width', WIDTH, wide ? 'Make narrower' : 'Make wider')}${b('hide', X, 'Hide')}</div>`
    }
    const render = () => {
      const shown = st.tiles.filter((x) => !x.off), off = st.tiles.filter((x) => x.off)
      const back = off.length ? `<div class="hidden-tiles"><b>Hidden</b>${off.map((x) => `<button type="button" class="btn" data-act="show" data-id="${x.id}">${PLUS}${tileOf(x.id).title}</button>`).join('')}</div>` : ''
      const seg = `<div class="seg" role="group" aria-label="Period">${[[3, '3 months'], [12, '12 months']].map(([n, w]) => `<button type="button" data-range="${n}" aria-pressed="${st.range === n}">${w}</button>`).join('')}</div>`
      const right = !modeA ? '' : st.edit ? '<button type="button" class="btn" data-act="reset">Reset</button><button type="button" class="btn" data-act="done">Finish</button>' : '<button type="button" class="btn" data-act="edit">Arrange</button>'
      body.innerHTML = `<div class="tools">${seg}<span class="gap"></span>${right}</div>${modeA && st.edit ? back : ''}
        <div class="tiles ${modeA && st.edit ? 'editing' : ''}">${shown.map((x) => {
          const t = tileOf(x.id), c = t.chart && CHARTS[t.chart](st.range, s)
          const ctl = modeA ? '' : `<button type="button" class="tool dots" data-act="menu" data-id="${x.id}" aria-label="Arrange ${t.title}" aria-haspopup="menu" aria-expanded="false">${DOTS}</button>`
          return `<section class="card tile ${t.figure ? 'is-figure' : ''}" data-tile="${x.id}" data-w="${x.w}" ${!modeA || st.edit ? 'draggable="true"' : ''}>${modeA && st.edit ? tools(x, t, shown) : ''}<header><h2>${t.title}</h2>${ctl}</header>${c ? `<p class="under">${t.about(c).replace(/^./, (z) => z.toUpperCase())}</p>` : ''}${inside(t, c, st)}</section>`
        }).join('')}</div>${modeA ? '' : back}`
      charts()
    }
    const charts = () => { for (const p of body.querySelectorAll('.plot')) { const t = tileOf(p.closest('.tile').dataset.tile); draw(p, CHARTS[t.chart](st.range, s), tip) } }
    const focusOn = (act, id) => (body.querySelector(`[data-act="${act}"][data-id="${id}"]`) || body.querySelector('[data-act="edit"], [data-act="done"], .dots'))?.focus({ preventScroll: true })
    const move = (id, step) => {
      const shown = st.tiles.filter((x) => !x.off), a = shown.findIndex((x) => x.id === id), b = shown[a + step]
      if (!b) return
      const i = st.tiles.findIndex((x) => x.id === id), j = st.tiles.indexOf(b);
      [st.tiles[i], st.tiles[j]] = [st.tiles[j], st.tiles[i]]
    }
    const act = (name, id) => {
      const x = st.tiles.find((y) => y.id === id)
      if (name === 'earlier') move(id, -1)
      if (name === 'later') move(id, 1)
      if (name === 'width') x.w = x.w > tileOf(id).w ? tileOf(id).w : x.w * 2
      if (name === 'hide') x.off = true
      if (name === 'show') x.off = false
      if (name === 'reset') st.tiles = start()
      if (name === 'edit') st.edit = true
      if (name === 'done') st.edit = false
      shutMenu(); render(); focusOn(modeA ? name : 'menu', id)
    }
    let from = null, top = 0
    const shutMenu = () => { const m = float.querySelector('.pop'); if (!m) return false; m.remove(); from?.setAttribute('aria-expanded', 'false'); return true }
    const openMenu = (b) => {
      if (shutMenu() && from === b) return
      from = b; top = body.scrollTop
      const id = b.dataset.id, x = st.tiles.find((y) => y.id === id), shown = st.tiles.filter((y) => !y.off), at = shown.indexOf(x)
      const m = document.createElement('div'); m.className = 'pop menu'; m.setAttribute('role', 'menu'); m.setAttribute('aria-label', `Arrange ${tileOf(id).title}`)
      const item = (a, icon, w, no) => no ? '' : `<button type="button" role="menuitem" data-act="${a}" data-id="${id}">${icon}${w}</button>`
      m.innerHTML = item('earlier', EARLIER, 'Move earlier', at === 0) + item('later', LATER, 'Move later', at === shown.length - 1) + item('width', WIDTH, x.w > tileOf(id).w ? 'Make narrower' : 'Make wider', small()) + item('hide', X, 'Hide')
      float.append(m); place(root, b, m, 34 - m.offsetWidth, 38)
      b.setAttribute('aria-expanded', 'true'); m.querySelector('button').focus({ preventScroll: true })
    }
    const click = (e) => {
      const b = e.target.closest('button')
      if (!b) { if (!e.target.closest('.pop')) shutMenu(); return }
      if (b.dataset.range) { st.range = +b.dataset.range; render(); body.querySelector(`[data-range="${st.range}"]`).focus({ preventScroll: true }) }
      else if (b.dataset.table) { const id = b.dataset.table; st.tables.has(id) ? st.tables.delete(id) : st.tables.add(id); render(); body.querySelector(`[data-table="${id}"]`).focus({ preventScroll: true }) }
      else if (b.dataset.act === 'menu') openMenu(b)
      else if (b.dataset.act && b.getAttribute('aria-disabled') !== 'true') act(b.dataset.act, b.dataset.id)
    }
    const keys = (e) => {
      const m = float.querySelector('.menu'); if (!m) return
      const all = [...m.querySelectorAll('button')], at = all.indexOf(document.activeElement)
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); all[(at + (e.key === 'ArrowDown' ? 1 : -1) + all.length) % all.length].focus() }
    }
    let held = null
    body.ondragstart = (e) => { const t = e.target.closest?.('.tile'); if (!t) return; held = t.dataset.tile; t.classList.add('held'); e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', held) }
    body.ondragover = (e) => { if (held) e.preventDefault() }
    body.ondrop = (e) => {
      const to = e.target.closest?.('.tile')?.dataset.tile; if (!held || !to) return
      e.preventDefault()
      const i = st.tiles.findIndex((x) => x.id === held), [x] = st.tiles.splice(i, 1), j = st.tiles.findIndex((y) => y.id === to)
      st.tiles.splice(to === held ? i : j + (j >= i ? 1 : 0), 0, x); held = null; render()
    }
    body.ondragend = () => { held = null; body.querySelector('.held')?.classList.remove('held') }
    root.addEventListener('click', click); float.addEventListener('keydown', keys)
    const scroll = () => { if (Math.abs(body.scrollTop - top) > 8) shutMenu(); tip(null) }
    body.addEventListener('scroll', scroll)
    const ro = new ResizeObserver(charts); ro.observe(body)
    render()
    if (s.menu) requestAnimationFrame(() => { const b = body.querySelector(`.dots[data-id="${s.menu}"]`); if (b) { openMenu(b); document.activeElement.blur() } })
    return {
      repaint: charts,
      escape: () => { if (shutMenu()) { from.focus(); return true } for (const p of body.querySelectorAll('.plot')) if (p.shut?.()) return true; if (st.edit) { act('done'); return true } return false },
      end: () => { ro.disconnect(); root.removeEventListener('click', click); float.removeEventListener('keydown', keys); body.removeEventListener('scroll', scroll); body.ondragstart = body.ondragover = body.ondrop = body.ondragend = null },
    }
  }

  /* ---------- the table ---------- */
  const FACETS = [
    { id: 'room', name: 'Room', of: (j) => j.room, all: ['Bathroom', 'Hall', 'Kitchen', 'Living room', 'Loft', 'Outside'], say: (v) => v },
    { id: 'state', name: 'State', of: stateOf, all: ['late', 'soon', 'later', 'done'], say: (v) => STATE[v] },
    { id: 'every', name: 'Repeats', of: (j) => String(j.every), all: ['1', '2', '3', '6', '12'], say: (v) => EVERY[v] },
  ]
  const COLS = [['job', 'Job'], ['room', 'Room'], ['every', 'Repeats'], ['due', 'Due']]
  const SORTS = [['due', 1, 'Due, soonest first'], ['due', -1, 'Due, latest first'], ['job', 1, 'Job, A to Z'], ['job', -1, 'Job, Z to A'], ['room', 1, 'Room, A to Z'], ['every', 1, 'Repeats, most often first']]
  const PER = 10

  const Jobs = ({ root, body, float, s }) => {
    const st = { q: '', card: !!s.card, on: { room: new Set(s.on?.room), state: new Set(s.on?.state), every: new Set(s.on?.every) }, by: 'due', dir: 1, page: 1 }
    const oneButton = s.filter === 'a', inCard = s.filter === 'c', narrow = () => root.clientWidth < 640
    const match = (j, skip) => (!st.q || `${j.job} ${j.room}`.toLowerCase().includes(st.q.toLowerCase())) && FACETS.every((f) => f.id === skip || !st.on[f.id].size || st.on[f.id].has(f.of(j)))
    const found = () => JOBS.filter((j) => match(j)).sort((a, b) => (a[st.by] < b[st.by] ? -1 : a[st.by] > b[st.by] ? 1 : a.due < b.due ? -1 : 1) * st.dir)
    const used = () => FACETS.filter((f) => st.on[f.id].size)
    const words = (f) => [...st.on[f.id]].map(f.say).join(', ')

    body.innerHTML = `
      <div class="note"><b>To do</b><span>1 job is overdue.</span><button type="button" class="quiet-link" data-late>Show it</button></div>
      <div class="tools"><label class="search">${I('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>')}<input type="search" placeholder="Search jobs and rooms" aria-label="Search jobs and rooms"></label><span class="chips"></span></div>
      <div class="card by" hidden></div>
      <div class="results"></div>`
    const chips = body.querySelector('.chips'), card = body.querySelector('.by'), results = body.querySelector('.results'), box = body.querySelector('.search input')

    const drawChips = () => {
      const on = used()
      const active = (f) => `<span class="chip">${oneButton ? '' : `<button type="button" data-open="${f.id}" aria-haspopup="dialog" aria-expanded="false">`}${f.name}: ${words(f)}${oneButton ? '' : '</button>'}<button type="button" class="x" data-clear="${f.id}" aria-label="Clear ${f.name}">${X}</button></span>`
      const clear = on.length > 1 ? '<button type="button" class="link" data-clear="all">Clear filters</button>' : ''
      const each = () => FACETS.map((f) => st.on[f.id].size ? active(f) : `<button type="button" class="chip idle" data-open="${f.id}" aria-haspopup="dialog" aria-expanded="false">${f.name}${DOWN}</button>`).join('')
      card.hidden = !(inCard && st.card)
      if (inCard) {
        chips.innerHTML = `<button type="button" class="btn" data-card aria-expanded="${!!st.card}">Filter</button>${st.card ? '' : on.map(active).join('') + clear}`
        card.innerHTML = st.card ? `<b>Filter by</b>${each()}${clear}` : ''
      } else chips.innerHTML = (oneButton ? `<button type="button" class="btn" data-open="all" aria-haspopup="dialog" aria-expanded="false">Filter</button>${on.map(active).join('')}` : each()) + clear
    }
    const head = ([id, name]) => `<th scope="col" aria-sort="${st.by === id ? (st.dir > 0 ? 'ascending' : 'descending') : 'none'}"><button type="button" data-sort="${id}">${name}<svg class="arrow" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="${st.by === id && st.dir < 0 ? 'M6 10V2M2.5 6.5 6 10l3.5-3.5' : 'M6 2v8M2.5 5.5 6 2l3.5 3.5'}"/></svg></button></th>`
    const tick = (j) => `<input class="box" type="checkbox" data-job="${esc(j.job)}" aria-label="${esc(j.job)}, done" ${j.done ? 'checked' : ''}>`
    const chip = (j) => stateOf(j) === 'later' ? '' : `<span class="state ${stateOf(j)}">${STATE[stateOf(j)]}</span>`
    const drawResults = () => {
      const all = found(), pages = Math.max(1, Math.ceil(all.length / PER)); st.page = Math.min(st.page, pages)
      const rows = all.slice((st.page - 1) * PER, st.page * PER), first = (st.page - 1) * PER
      if (!all.length) { results.innerHTML = `<div class="card blank" role="status"><b>No jobs match</b><span>${st.q ? `Nothing matches “${esc(st.q)}” with these filters.` : 'No job has all of these filters.'}</span><button type="button" class="btn" data-clear="every">Clear search and filters</button></div>`; return }
      const foot = `<div class="more"><span role="status">Showing ${first + 1}–${first + rows.length} of ${all.length}</span>${pages > 1 ? `<nav class="pages" aria-label="Pages"><button type="button" class="btn" data-go="${st.page - 1}" ${st.page === 1 ? 'aria-disabled="true"' : ''}>Previous</button>${Array.from({ length: pages }, (_, i) => `<button type="button" class="n" data-go="${i + 1}" aria-label="Page ${i + 1}" ${st.page === i + 1 ? 'aria-current="page"' : ''}>${i + 1}</button>`).join('')}<button type="button" class="btn" data-go="${st.page + 1}" ${st.page === pages ? 'aria-disabled="true"' : ''}>Next</button></nav>` : ''}</div>`
      results.innerHTML = narrow()
        ? `<label class="sort-by">Sort by<select>${SORTS.map(([k, d, w], i) => `<option value="${i}" ${st.by === k && st.dir === d ? 'selected' : ''}>${w}</option>`).join('')}</select></label><div class="card"><ul class="list">${rows.map((j) => `<li>${tick(j)}<span class="job">${j.job}<span class="sub">${j.room} · ${day(j.due)}</span></span>${chip(j)}</li>`).join('')}</ul>${foot}</div>`
        : `<div class="card"><table class="tbl"><caption>Jobs</caption><thead><tr><th scope="col"><span class="sr">Done</span></th>${COLS.map(head).join('')}<th scope="col"><span class="sr">State</span></th></tr></thead><tbody>${rows.map((j) => `<tr><td>${tick(j)}</td><td class="job">${j.job}</td><td class="dim">${j.room}</td><td class="dim">${EVERY[j.every]}</td><td class="num">${day(j.due)}</td><td>${chip(j)}</td></tr>`).join('')}</tbody></table>${foot}</div>`
    }

    let open = null, top = 0
    const shut = () => { const m = float.querySelector('.pop'); if (!m) return false; float.innerHTML = ''; const b = body.querySelector(`[data-open="${open}"]`); b?.setAttribute('aria-expanded', 'false'); open = null; return b || true }
    const panel = (id, focus = true) => {
      const facets = id === 'all' ? FACETS : FACETS.filter((f) => f.id === id)
      const m = document.createElement('div')
      m.className = `pop filter ${facets.length > 1 ? 'big' : ''} ${narrow() ? 'sheet' : ''}`
      m.setAttribute('role', 'dialog'); m.setAttribute('aria-label', facets.length > 1 ? 'Filters' : facets[0].name)
      const paint = () => {
        const n = found().length, any = facets.some((f) => st.on[f.id].size)
        m.innerHTML = `<div class="sets">${facets.map((f) => `<fieldset><legend>${f.name}</legend>${f.all.map((v) => `<label><input class="box" type="checkbox" data-facet="${f.id}" value="${v}" ${st.on[f.id].has(v) ? 'checked' : ''}><span>${f.say(v)}</span><span class="dim num">${JOBS.filter((j) => match(j, f.id) && f.of(j) === v).length}</span></label>`).join('')}</fieldset>`).join('')}</div><footer>${any ? `<button type="button" class="link" data-clear="${id}">Clear</button>` : ''}<button type="button" class="btn main" data-shut>${n ? `Show ${plural(n, 'job')}` : 'No jobs match'}</button></footer>`
      }
      m.addEventListener('change', (e) => {
        const { facet } = e.target.dataset, v = e.target.value
        e.target.checked ? st.on[facet].add(v) : st.on[facet].delete(v)
        st.page = 1; paint(); drawChips(); drawResults(); expanded()
        m.querySelector(`[data-facet="${facet}"][value="${v}"]`).focus({ preventScroll: true })
      })
      const expanded = () => body.querySelector(`[data-open="${id}"]`)?.setAttribute('aria-expanded', 'true')
      float.innerHTML = narrow() ? '<div class="veil"></div>' : ''
      paint(); float.append(m); open = id; top = body.scrollTop; expanded()
      const b = body.querySelector(`[data-open="${id}"]`)
      if (!narrow()) place(root, b.closest('.chip') || b, m, 0, 42)
      if (focus) m.querySelector('input').focus({ preventScroll: true })
    }
    const refresh = () => { st.page = 1; drawChips(); drawResults() }
    const click = (e) => {
      if (e.target.closest('.veil')) { shut()?.focus?.(); return }
      const b = e.target.closest('button')
      if (!b || !(body.contains(b) || float.contains(b))) { if (!e.target.closest('.pop')) shut(); return }
      const d = b.dataset
      if ('late' in d) { shut(); st.on.state = new Set(['late']); refresh() }
      else if ('shut' in d) shut()?.focus?.()
      else if ('card' in d) { shut(); st.card = !st.card; drawChips(); chips.querySelector('[data-card]').focus({ preventScroll: true }) }
      else if (d.open) { const same = open === d.open; shut(); if (!same) panel(d.open) }
      else if (d.clear) {
        const inPanel = float.contains(b), was = open
        for (const f of FACETS) if (['all', 'every', f.id].includes(d.clear)) st.on[f.id].clear()
        if (d.clear === 'every') { st.q = ''; box.value = '' }
        shut(); refresh(); if (inPanel) panel(was); else (body.querySelector('[data-card], [data-open]')).focus({ preventScroll: true })
      }
      else if (d.sort) { if (st.by === d.sort) st.dir *= -1; else { st.by = d.sort; st.dir = 1 } st.page = 1; drawResults(); results.querySelector(`[data-sort="${d.sort}"]`).focus({ preventScroll: true }) }
      else if (d.go && b.getAttribute('aria-disabled') !== 'true') { st.page = +d.go; drawResults(); results.querySelector('.n[aria-current]')?.focus({ preventScroll: true }) }
    }
    box.oninput = () => { st.q = box.value.trim(); st.page = 1; drawResults() }
    const change = (e) => {
      if (e.target.matches('.sort-by select')) { [st.by, st.dir] = SORTS[+e.target.value]; st.page = 1; drawResults(); results.querySelector('.sort-by select').focus({ preventScroll: true }) }
      if (e.target.dataset.job) { const j = JOBS.find((x) => x.job === e.target.dataset.job), top = e.target.dataset.job; JOBS[JOBS.indexOf(j)] = { ...j, done: e.target.checked }; drawResults(); [...results.querySelectorAll('[data-job]')].find((x) => x.dataset.job === top)?.focus({ preventScroll: true }) }
    }
    results.addEventListener('change', change)
    root.addEventListener('click', click)
    const scroll = () => { if (!narrow() && Math.abs(body.scrollTop - top) > 8) shut() }
    body.addEventListener('scroll', scroll)
    drawChips(); drawResults()
    if (s.panel) requestAnimationFrame(() => panel(s.panel, false))
    return {
      escape: () => { const b = shut(); if (!b) return false; b.focus?.(); return true },
      end: () => { root.removeEventListener('click', click); body.removeEventListener('scroll', scroll) },
    }
  }

  window.PAGES = { Overview, Jobs }

  // One chart tile at its real size, for the question about chart colours.
  window.drawTile = (el, id, way, chart) => {
    const t = tileOf(id), c = CHARTS[t.chart](12, { chart })
    el.classList.add('hu', 'one'); paintWay(el, way)
    el.innerHTML = `<section class="card tile"><header><h2>${t.title}</h2></header><p class="under">${range(c)}</p>${legend(c)}<div class="plot" tabindex="0" role="img" aria-label="${esc(sayChart(t, c))}"></div><div class="line"><span class="btn main">Add a job</span><span class="state done">Done</span><span class="state late">Overdue</span></div></section><div class="hu-float"></div>`
    const p = el.querySelector('.plot'), tip = tipFor(el, el.querySelector('.hu-float'))
    new ResizeObserver(() => draw(p, c, tip)).observe(p)
  }
})()
