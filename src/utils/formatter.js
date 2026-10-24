export function today() {
  return new Date().toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
  })
}

/** A date (today by default) in the '26 10 24 style of an old film camera's date stamp. */
export function filmDate(d = new Date()) {
  const pad = n => String(n).padStart(2, '0')
  return `'${pad(d.getFullYear() % 100)} ${pad(d.getMonth() + 1)} ${pad(d.getDate())}`
}
