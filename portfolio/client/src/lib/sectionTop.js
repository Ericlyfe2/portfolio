/* Document position of a section. Measures the untransformed ScrollScene wrapper
   when there is one, so scroll animations do not skew the result. */
export default function sectionTop(id) {
  const el = document.getElementById(id)
  if (!el) return null
  const box = el.closest('[data-scene]') ?? el
  return box.getBoundingClientRect().top + window.scrollY
}
