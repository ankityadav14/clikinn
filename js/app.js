const $ = (s, root = document) => root.querySelector(s)
const $$ = (s, root = document) => [...root.querySelectorAll(s)]
const yearNode = $('#year')
if (yearNode) yearNode.textContent = new Date().getFullYear()
$$('.current-year').forEach(
  node => (node.textContent = new Date().getFullYear())
)
const menu = $('.menu-toggle'),
  nav = $('.main-nav')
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
}
if (nav && menu)
  $$('.main-nav a').forEach(a =>
    a.addEventListener('click', () => {
      nav.classList.remove('open')
      menu.setAttribute('aria-expanded', 'false')
      menu.setAttribute('aria-label', 'Open navigation')
      menu.textContent = '☰'
    })
  )
const siteHeader = $('.site-header')
if (siteHeader) {
  const updateHeader = () =>
    siteHeader.classList.toggle('scrolled', window.scrollY > 8)
  updateHeader()
  window.addEventListener('scroll', updateHeader, { passive: true })
}
const toast = $('#toast')
let toastTimer
function notify (message) {
  toast.textContent = message
  toast.classList.add('show')
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3600)
}
$('#contactForm').addEventListener('submit', e => {
  e.preventDefault()
  if (!e.currentTarget.reportValidity()) return
  notify(
    'Form validated locally. Connect an email/API service to deliver this enquiry.'
  )
  e.currentTarget.querySelector('.form-status').textContent =
    'Validation passed. No data was transmitted; connect a backend/email provider to receive enquiries.'
})
$('#loginForm').addEventListener('submit', e => {
  e.preventDefault()
  if (!e.currentTarget.reportValidity()) return
  notify('Authentication is not configured. No sign-in was attempted.')
})
$('#signupForm').addEventListener('submit', e => {
  e.preventDefault()
  if (!e.currentTarget.reportValidity()) return
  notify('Account service is not configured. No account was created.')
})
const dashboardViews = {
  overview: {
    title: 'Overview',
    html: `<h1>Good morning 👋</h1><p class="muted">Here's what's happening with your team.</p><div class="dash-metrics"><div><small>Total calls</small><b>1,284</b></div><div><small>Answered</small><b>1,092</b></div><div><small>Avg. wait time</small><b>00:24</b></div><div><small>Active agents</small><b>18 / 24</b></div></div><div class="dash-table"><h3>Recent calls</h3><table><thead><tr><th>Contact</th><th>Agent</th><th>Duration</th><th>Status</th></tr></thead><tbody><tr><td>Jamie Wilson</td><td>Maya</td><td>04:32</td><td>Answered</td></tr><tr><td>Northwind Ltd.</td><td>Sam</td><td>02:18</td><td>Answered</td></tr><tr><td>Chris Martin</td><td>Alex</td><td>—</td><td>Missed</td></tr></tbody></table></div>`
  },
  calls: {
    title: 'Calls',
    html: `<h1>Calls</h1><p class="muted">Recent call activity · sample preview data</p><div class="dash-table"><table><thead><tr><th>Contact</th><th>Number</th><th>Agent</th><th>Duration</th><th>Status</th></tr></thead><tbody><tr><td>Jamie Wilson</td><td>+91 98••• 1234</td><td>Maya</td><td>04:32</td><td>Answered</td></tr><tr><td>Northwind Ltd.</td><td>+91 97••• 8831</td><td>Sam</td><td>02:18</td><td>Answered</td></tr></tbody></table></div>`
  },
  agents: {
    title: 'Agents',
    html: `<h1>Agents</h1><p class="muted">Team presence · sample preview data</p><div class="dash-table"><table><thead><tr><th>Name</th><th>Role</th><th>Status</th></tr></thead><tbody><tr><td>Maya Sharma</td><td>Agent</td><td>Available</td></tr><tr><td>Sam Patel</td><td>Supervisor</td><td>On a call</td></tr><tr><td>Alex Morgan</td><td>Agent</td><td>Wrap-up</td></tr></tbody></table></div>`
  },
  contacts: {
    title: 'Contacts',
    html: `<h1>Contacts</h1><p class="muted">Sample contact directory</p><label class="search-label">Search contacts<input id="contactSearch" placeholder="Search by name or company"></label><div class="dash-table"><table><tbody id="contactRows"><tr><td>Jamie Wilson</td><td>Northwind</td><td>jamie@example.test</td></tr><tr><td>Chris Martin</td><td>Acme</td><td>chris@example.test</td></tr><tr><td>Priya Shah</td><td>Contoso</td><td>priya@example.test</td></tr></tbody></table></div>`
  },
  settings: {
    title: 'Settings',
    html: `<h1>Settings</h1><p class="muted">Local preview preferences (not saved to a server)</p><div class="dash-table"><label>Workspace name<input value="Clikinn demo workspace"></label><label style="display:block;margin-top:15px">Default timezone<select><option>Asia/Kolkata</option><option>UTC</option></select></label><button class="button button-lime" id="savePreview" style="margin-top:18px">Save preview settings</button></div>`
  }
}
$$('.dash-link').forEach(btn =>
  btn.addEventListener('click', () => {
    $$('.dash-link').forEach(b => b.classList.remove('active'))
    btn.classList.add('active')
    const view = dashboardViews[btn.dataset.view]
    $('#dashTitle').textContent = view.title
    $('#dashView').innerHTML = view.html
    const search = $('#contactSearch')
    if (search)
      search.addEventListener('input', () =>
        $$('#contactRows tr').forEach(
          row =>
            (row.hidden = !row.textContent
              .toLowerCase()
              .includes(search.value.toLowerCase()))
        )
      )
    const save = $('#savePreview')
    if (save)
      save.addEventListener('click', () =>
        notify('Preview only: settings are not persisted.')
      )
  })
)
// The docs and API now live on dedicated pages; the homepage keeps normal section navigation.

// Product feature switcher (content changes in place, preserving the reference layout).
const featureContent = {
  routes: {
    title: 'Menus and queues that send every caller to the right people.',
    desc: 'Build an IVR menu by menu — “press 1 for orders” — with your own recordings, opening hours and a fallback for when nobody presses. Queues ring the right groups in order.',
    bullets: [
      'Multi-level IVR menus with dial-by-extension',
      'Ring all, round robin, longest idle or fewest calls',
      'Waiting music, a wait limit, then voicemail or a person'
    ],
    panel: 'Main menu',
    sub: 'Main menu · key presses & destinations'
  },
  live: {
    title: 'See your whole floor, as it happens.',
    desc: 'Watch who is talking, who is free and where callers are waiting. Give supervisors the tools to step in at the right moment.',
    bullets: [
      'Live agent availability and queue activity',
      'Listen, whisper or join a call when needed',
      'Spot missed calls and long wait times'
    ],
    panel: 'Live wallboard',
    sub: 'Agent status · live call activity'
  },
  contacts: {
    title: 'Every call lands on a contact and a ticket.',
    desc: 'The caller’s name and history pop up while the phone rings. A repeat call joins their open ticket instead of starting a new one, so nothing falls through.',
    bullets: [
      'Contacts, companies, custom fields and saved filters',
      'Notes with @mentions, tasks with reminders',
      'SLA deadlines and automations on every ticket'
    ],
    panel: 'Contact activity',
    sub: 'Customer record · tickets · call history'
  },
  reports: {
    title: 'Know what is happening across your team.',
    desc: 'Turn call activity into clear reports that help managers understand service levels, agent performance and customer demand.',
    bullets: [
      'Call volumes, missed calls and wait times',
      'Agent and queue performance reports',
      'Exportable reports for your team'
    ],
    panel: 'Reports',
    sub: 'Call performance · this week'
  },
  campaigns: {
    title: 'Campaigns that keep your team talking.',
    desc: 'Load a list and let the dialler pace the calls — preview, progressive or predictive — inside the hours you set and away from your do-not-call list.',
    bullets: [
      'Retries and call-backs by the call’s disposition',
      'Do-not-call list honoured everywhere',
      'Pick which of your numbers customers see'
    ],
    panel: 'Campaigns',
    sub: 'Outbound calling · campaign activity'
  }
}
const featureTabs = $$('.feature-tab')
function activateFeature (tab) {
  featureTabs.forEach(t => {
    const active = t === tab
    t.classList.toggle('active', active)
    t.setAttribute('aria-selected', String(active))
    t.tabIndex = active ? 0 : -1
  })
  const data = featureContent[tab.dataset.feature]
  if (!data) return
  const panel = $('.showcase-window')
  if (panel) panel.classList.add('is-changing')
  const showcase = $('.showcase-layout')
  if (showcase) showcase.setAttribute('aria-labelledby', tab.id)
  $('#featureTitle').textContent = data.title
  $('#featureDescription').textContent = data.desc
  $('#featureBullets').innerHTML = data.bullets
    .map(item => `<li>${item}</li>`)
    .join('')
  $('#featurePanelTitle').textContent = data.panel
  $('#featurePanelSub').textContent = data.sub
  requestAnimationFrame(() => {
    if (panel) panel.classList.remove('is-changing')
  })
}
featureTabs.forEach((tab, index) => {
  tab.addEventListener('click', () => activateFeature(tab))
  tab.addEventListener('keydown', e => {
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)) return
    e.preventDefault()
    let next = index
    if (e.key === 'ArrowRight') next = (index + 1) % featureTabs.length
    if (e.key === 'ArrowLeft')
      next = (index - 1 + featureTabs.length) % featureTabs.length
    if (e.key === 'Home') next = 0
    if (e.key === 'End') next = featureTabs.length - 1
    featureTabs[next].focus()
    activateFeature(featureTabs[next])
  })
})
$$('.billing-option').forEach(btn =>
  btn.addEventListener('click', () => {
    $$('.billing-option').forEach(b => {
      b.classList.remove('active')
      b.setAttribute('aria-pressed', 'false')
    })
    btn.classList.add('active')
    btn.setAttribute('aria-pressed', 'true')
    $$('[data-monthly][data-yearly]').forEach(
      price => (price.textContent = price.dataset[btn.dataset.billing])
    )
    const note = $('.pricing-note')
    if (note)
      note.textContent =
        btn.dataset.billing === 'yearly'
          ? 'Yearly billing selected. Confirm current taxes, telephony charges and billing terms with sales.'
          : 'Monthly billing selected. Confirm current taxes, telephony charges and billing terms with sales.'
  })
)
const palette = $('.command-palette'),
  paletteInput = $('.palette-input')
if (palette && paletteInput) {
  const rows = $$('.palette-row', palette)
  paletteInput.addEventListener('input', () => {
    const q = paletteInput.value.trim().toLowerCase()
    rows.forEach(row => (row.hidden = q && !row.dataset.command.includes(q)))
  })
  rows.forEach(row =>
    row.addEventListener('click', () => {
      paletteInput.value = row.textContent.trim().replace(/\s+/g, ' ')
      paletteInput.dispatchEvent(new Event('input'))
    })
  )
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault()
      palette.scrollIntoView({ behavior: 'smooth', block: 'center' })
      palette.classList.add('palette-focus')
      paletteInput.focus({ preventScroll: true })
    }
    if (e.key === 'Escape' && document.activeElement === paletteInput) {
      paletteInput.value = ''
      paletteInput.dispatchEvent(new Event('input'))
      paletteInput.blur()
      palette.classList.remove('palette-focus')
    }
  })
  paletteInput.addEventListener('blur', () =>
    palette.classList.remove('palette-focus')
  )
}
// Keep the navigation visible and indicate the section currently in view.
const header = $('.site-header')
let lastScroll = 0
window.addEventListener(
  'scroll',
  () => {
    const y = window.scrollY
    if (header) header.classList.toggle('scrolled', y > 12)
    lastScroll = y
  },
  { passive: true }
)
const sectionLinks = $$('.main-nav a[href^="#"]')
if ('IntersectionObserver' in window && sectionLinks.length) {
  const sections = sectionLinks
    .map(a => $(a.getAttribute('href')))
    .filter(Boolean)
  const observer = new IntersectionObserver(
    entries =>
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          sectionLinks.forEach(a => {
            if (a.getAttribute('href') === '#' + entry.target.id)
              a.setAttribute('aria-current', 'page')
            else a.removeAttribute('aria-current')
          })
        }
      }),
    { rootMargin: '-25% 0px -65% 0px' }
  )
  sections.forEach(section => observer.observe(section))
}
