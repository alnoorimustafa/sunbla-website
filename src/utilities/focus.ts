// Move keyboard and screen reader focus without scrolling. main.css hides the ring.
export function focusQuietly(element: HTMLElement | null) {
  if (!element) return
  element.setAttribute('tabindex', '-1')
  element.focus({ preventScroll: true })
}
