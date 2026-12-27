// Draws the invented app "Home Upkeep" into any element and keeps it live.
// drawApp(el, { way, page, arrange, chart, filter, … }) returns set(). The pages are in pages.js.
(() => {
  const p = (d, s = 20) => `<svg class="ln" width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`
  const ICON = {
    Overview: p('<rect x="3" y="3" width="8" height="10" rx="1.5"/><rect x="13" y="3" width="8" height="6" rx="1.5"/><rect x="13" y="11" width="8" height="10" rx="1.5"/><rect x="3" y="15" width="8" height="6" rx="1.5"/>'),
    Jobs: p('<path d="M9 6h12M9 12h12M9 18h12M3.5 6l1 1 2-2M3.5 12l1 1 2-2M3.5 18l1 1 2-2"/>'),
    Calendar: p('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'),
    Rooms: p('<path d="M5 21V4a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v17M2 21h20M12 12h.01"/>'),
    Suppliers: p('<path d="M2 17V6h12v11M14 10h4l4 4v3h-2M9 17h6"/><circle cx="6.5" cy="17.5" r="2"/><circle cx="17.5" cy="17.5" r="2"/>'),
    Profile: p('<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4.5 4.3-6 8-6s7 1.5 8 6"/>'),
    Settings: p('<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.5"/><circle cx="8" cy="17" r="2.5"/>'),
    'Sign out': p('<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>'),
    menu: p('<path d="M4 7h16M4 12h16M4 17h16"/>'),
    close: p('<path d="M6 6l12 12M18 6L6 18"/>'),
  }
  window.LINE = p
  const GROUPS = [['Overview', 'Jobs', 'Calendar'], ['Rooms', 'Suppliers']]
  const FOOT = ['Profile', 'Settings', 'Sign out']
  const icon = `<span class="app-icon" aria-hidden="true"><svg width="15" height="15" viewBox="0 0 24 24"><path fill="currentColor" d="M12 3.2 2.8 11h2.7v9h4.7v-5.5h3.6V20h4.7v-9h2.7z"/></svg></span>`
  const nav = (name, page) => `<li><button type="button" class="nav" data-page="${name}" ${name === page ? 'aria-current="page"' : ''}>${ICON[name]}<span>${name}</span></button></li>`
  const wayOf = (id) => window.COLOURWAYS.find((w) => w.id === id)
  window.paintWay = (el, id) => {
    const theme = el.closest('[data-theme]')?.dataset.theme || 'light'
    for (const [name, value] of Object.entries(wayOf(id)[theme])) el.style.setProperty(`--${name}`, value)
  }

  window.drawApp = (el, start) => {
    const s = { way: 'violet', open: undefined, page: 'Overview', arrange: 'a', chart: 'a', filter: 'a', ...start }
    let wide = null, small = null, view = null
    el.classList.add('hu')
    el.innerHTML = `
      <button type="button" class="hu-menu"></button>
      <div class="hu-scrim"></div>
      <nav class="hu-side" aria-label="Main" tabindex="-1">
        <div class="hu-name">${icon}<span>Home Upkeep</span></div>
        <div class="hu-groups"></div><ul class="hu-foot"></ul>
      </nav>
      <section class="hu-main"><header class="hu-head"><h1></h1><span class="act"></span></header><div class="hu-body"></div></section>
      <div class="hu-float"></div>`
    const $ = (q) => el.querySelector(q)
    const menu = $('.hu-menu'), side = $('.hu-side')
    const over = () => el.clientWidth < 1024

    const page = () => {
      view?.end?.(); view = null
      $('.hu-float').innerHTML = ''
      $('.hu-groups').innerHTML = GROUPS.map((g) => `<ul>${g.map((n) => nav(n, s.page)).join('')}</ul>`).join('')
      $('.hu-foot').innerHTML = FOOT.map((n) => nav(n, s.page)).join('')
      $('h1').textContent = s.page
      $('.act').innerHTML = ['Jobs', 'Overview'].includes(s.page) ? '<button type="button" class="btn main">Add a job</button>' : ''
      const body = $('.hu-body'), draw = window.PAGES[s.page]
      body.scrollTop = 0
      if (draw) view = draw({ root: el, body, float: $('.hu-float'), s })
      else body.innerHTML = `<div class="card blank"><b>${s.page}</b><span>This page is not drawn. Only Overview and Jobs are.</span></div>`
    }
    const shell = () => {
      const o = over()
      el.classList.toggle('over', o); el.classList.toggle('dock', !o)
      el.classList.toggle('narrow', el.clientWidth < 640)
      el.classList.toggle('open', s.open); el.classList.toggle('shut', !s.open)
      menu.innerHTML = o && s.open ? ICON.close : ICON.menu
      const words = o ? (s.open ? 'Close the menu' : 'Menu') : s.open ? 'Show icons only' : 'Show the words'
      menu.setAttribute('aria-label', words); menu.title = `${words} (M)`
      menu.setAttribute('aria-expanded', s.open)
      $('.hu-main').inert = o && s.open
      for (const b of el.querySelectorAll('.nav')) b.title = !o && !s.open ? b.dataset.page : ''
      paintWay(el, s.way)
    }
    const toggle = (open = !s.open) => { s.open = open; shell(); if (over()) (open ? side : menu).focus({ preventScroll: true }) }
    menu.onclick = () => toggle()
    $('.hu-scrim').onclick = () => toggle(false)
    side.addEventListener('click', (e) => {
      const item = e.target.closest('.nav')
      if (!item || item.dataset.page === 'Sign out') return
      s.page = item.dataset.page; page()
      if (over()) toggle(false); else { shell(); $('.nav[aria-current]').focus({ preventScroll: true }) }
    })
    el.keys = (e) => {
      if (e.key === 'Escape') { if (view?.escape?.()) return; if (over() && s.open) toggle(false); return }
      if (e.target.matches?.('input:not([type=checkbox]), select') || e.metaKey || e.ctrlKey || e.altKey) return
      if (e.key === 'm' || e.key === 'M') toggle()
    }
    el.addEventListener('keydown', (e) => { if (!el.dataset.global) el.keys(e) })
    const seen = new ResizeObserver(() => {
      const w = !over(), n = el.clientWidth < 640
      if (w !== wide) { if (wide !== null || s.open === undefined) s.open = w; wide = w }
      shell()
      if (n !== small) { small = n; page() }
    })
    seen.observe(el)
    return (next) => {
      Object.assign(s, next)
      shell()
      if (['page', 'arrange', 'chart', 'filter'].some((k) => k in next)) page()
      else view?.repaint?.()
    }
  }

  window.drawSpec = (el, id) => {
    el.classList.add('spec')
    el.innerHTML = `
      <div class="top">${icon}<span>${wayOf(id).name}</span></div>
      <div class="items"><div class="item on">Jobs</div><div class="item">Calendar</div></div>
      <div class="line"><span class="btn main">Add a job</span><span class="state done">Done</span></div>
      <div class="line"><span class="btn remove">Remove job</span><span class="state late">Overdue</span></div>
      <div class="line"><span class="chip">Kitchen ${p('<path d="M7 7l10 10M17 7L7 17"/>', 16)}</span><span class="btn ring">Filter</span></div>
      <a class="link" href="#" onclick="return false">Show all 23 jobs</a>`
    paintWay(el, id)
  }

  // A frame draws the app at its real size and scales it to the room there is.
  window.fitFrames = () => {
    for (const f of document.querySelectorAll('.frame')) {
      const inner = f.firstElementChild, w = +f.dataset.w, h = +f.dataset.h
      inner.style.cssText += `;width:${w}px;height:${h}px;transform-origin:0 0`
      const fit = () => { const k = Math.min(1, f.clientWidth / w); inner.style.transform = `scale(${k})`; f.style.height = `${h * k}px` }
      new ResizeObserver(fit).observe(f); fit()
    }
  }
})()
