/**
 * Standard-Karten asynchron laden – nicht im initialen App-Bundle.
 */
export async function loadDefaultCards() {
  const mod = await import('./ihk-default-cards.js')
  return mod.DEFAULT_CARDS
}
