// Storage can be blocked (private mode, strict settings); the site then just forgets the choice.
export function save(key, value) {
  try {
    window.localStorage.setItem(key, value)
  } catch {
    // Nothing to do.
  }
}
