;(() => {
  let preference
  try {
    preference = localStorage.getItem('portfolio-theme')
  } catch {
    // System preference remains available if storage is blocked.
  }
  const dark =
    preference === 'dark' ||
    (preference !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches)
  document.documentElement.classList.toggle('dark', dark)
  document.documentElement.style.colorScheme = dark ? 'dark' : 'light'
})()
