/**
 * Whether this visitor has navigated inside the app yet.
 *
 * A back control needs to know if there is somewhere of ours to go back TO.
 * `window.history.length` cannot answer that — it counts entries from other
 * sites too, so arriving from a search result looks identical to arriving
 * from the homepage, and "All work" would throw the visitor off the site.
 *
 * Module scope is exactly the right lifetime. It survives client-side
 * navigation, because the bundle is not re-evaluated, and resets to zero on a
 * real page load — which is precisely when there is no in-app history left.
 */
let inAppNavigations = 0;

export function recordInAppNavigation() {
  inAppNavigations += 1;
}

export function hasInAppHistory() {
  return inAppNavigations > 0;
}
