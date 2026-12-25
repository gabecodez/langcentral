// Load the local modules from this trusted entry point under strict-dynamic.
function loadModule(file) {
  const module = document.createElement('script')
  module.type = 'module'
  module.src = new URL(file, import.meta.url).href
  document.head.append(module)
}
if (document.querySelector('[data-globe]')) loadModule('./globe.js')
if (document.querySelector('[data-lesson-check]')) loadModule('./lesson.js')

// Only the public reading pages use AdSense. Keep previews and copies ad-free.
if (location.origin === 'https://gabecodez.github.io' && location.pathname.startsWith('/langcentral/')) {
  const beacon = document.createElement('script')
  beacon.type = 'module'
  beacon.src = 'https://static.cloudflareinsights.com/beacon.min.js'
  beacon.dataset.cfBeacon = JSON.stringify({ token: '36ef973e33aa4863bb3443e5e3e0b329' })
  document.head.append(beacon)

  const ads = document.createElement('script')
  ads.async = true
  ads.crossOrigin = 'anonymous'
  ads.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7669980320440394'
  document.head.append(ads)
}
