// Shared helper for in-page links (Navbar links and the Hero buttons).
// Reads the "#section-id" from the link's href and scrolls to that section smoothly.
// This only scrolls the page; it does not touch any React state.
export function scrollToSection(e) {
  e.preventDefault()
  const targetId = e.currentTarget.getAttribute('href').slice(1) // '#about' -> 'about'
  const targetSection = document.getElementById(targetId)

  if (targetSection) {
    targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}
