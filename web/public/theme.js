// Sets the theme before the first paint, so a dark page never flashes white. It follows the
// system, unless this device has a stored choice. A file of its own, so that a strict content
// security policy allows it. The key is the one in src/lib/theme.ts, and a test holds them together.
;(() => {
  const system = matchMedia('(prefers-color-scheme: dark)')
  let choice = null
  try {
    choice = localStorage.getItem('theme')
  } catch {
    // Storage is off: follow the system.
  }
  const apply = () => {
    const dark = choice === 'dark' || (choice !== 'light' && system.matches)
    document.documentElement.classList.toggle('dark', dark)
  }
  apply()
  system.addEventListener('change', apply)
  addEventListener('themechoice', (event) => {
    choice = event.detail
    apply()
  })
})()
