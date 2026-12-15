document
  .querySelectorAll('.current-year')
  .forEach(el => (el.textContent = new Date().getFullYear()))
const menu = document.querySelector('.menu-toggle'),
  nav = document.querySelector('.main-nav')
if (menu && nav) {
  menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open')
    menu.setAttribute('aria-expanded', String(open))
    menu.setAttribute(
      'aria-label',
      open ? 'Close navigation' : 'Open navigation'
    )
    menu.textContent = open ? '×' : '☰'
  })
  nav.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => {
      nav.classList.remove('open')
      menu.setAttribute('aria-expanded', 'false')
      menu.textContent = '☰'
    })
  )
}
const body = document.body,
  theme = document.querySelector('.theme-toggle')
if (theme) {
  if (localStorage.getItem('clikinn-docs-theme') === 'light')
    body.classList.add('light-theme')
  theme.addEventListener('click', () => {
    body.classList.toggle('light-theme')
    localStorage.setItem(
      'clikinn-docs-theme',
      body.classList.contains('light-theme') ? 'light' : 'dark'
    )
  })
}
const searchInputs = [
  document.querySelector('#docsSearch'),
  document.querySelector('.sidebar-filter')
].filter(Boolean)
function runSearch (value) {
  const q = value.trim().toLowerCase()
  document
    .querySelectorAll(
      '.sidebar-group a,.guide-card,.api-side-group a,.api-resource-card'
    )
    .forEach(el => {
      const match = !q || el.textContent.toLowerCase().includes(q)
      el.style.opacity = match ? '1' : '.28'
      el.style.pointerEvents = match ? '' : 'none'
    })
}
searchInputs.forEach(input =>
  input.addEventListener('input', () => {
    searchInputs.forEach(other => {
      if (other !== input) other.value = input.value
    })
    runSearch(input.value)
  })
)
document.addEventListener('keydown', e => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    ;(
      document.querySelector('#docsSearch') ||
      document.querySelector('.sidebar-filter')
    )?.focus()
  }
  if (
    e.key === '/' &&
    !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)
  ) {
    e.preventDefault()
    ;(
      document.querySelector('#docsSearch') ||
      document.querySelector('.sidebar-filter')
    )?.focus()
  }
})
document.querySelectorAll('.copy-code').forEach(btn =>
  btn.addEventListener('click', async () => {
    const code =
      btn.closest('.code-panel')?.querySelector('code')?.innerText || ''
    try {
      await navigator.clipboard.writeText(code)
      btn.textContent = 'Copied'
      setTimeout(() => (btn.textContent = 'Copy'), 1400)
    } catch {
      btn.textContent = 'Select code'
    }
  })
)
const tocLinks = [...document.querySelectorAll('.docs-toc a')]
if ('IntersectionObserver' in window && tocLinks.length) {
  const observer = new IntersectionObserver(
    entries =>
      entries.forEach(entry => {
        if (entry.isIntersecting)
          tocLinks.forEach(a =>
            a.classList.toggle('active', a.hash === '#' + entry.target.id)
          )
      }),
    { rootMargin: '-15% 0px -75% 0px' }
  )
  document
    .querySelectorAll('.docs-article section[id]')
    .forEach(s => observer.observe(s))
}

// API reference sidebar follows the section currently in view.
const apiSideLinks = [
  ...document.querySelectorAll('.api-side-group a[href^="#"]')
]
if ('IntersectionObserver' in window && apiSideLinks.length) {
  const apiObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          apiSideLinks.forEach(link =>
            link.classList.toggle('active', link.hash === '#' + entry.target.id)
          )
        }
      })
    },
    { rootMargin: '-18% 0px -72% 0px' }
  )
  document
    .querySelectorAll('.api-content section[id]')
    .forEach(section => apiObserver.observe(section))
}
