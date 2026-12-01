// Sends a Pendo Track Event without letting analytics failures affect the app.
// Event names must match the track types registered in Pendo exactly.
export function trackPendoEvent(eventName: string, properties: { [key: string]: string | number | boolean } = {}) {
  try {
    if (typeof pendo !== 'undefined' && typeof pendo.track === 'function') {
      pendo.track(eventName, properties);
    }
  } catch (e) {
    console.warn('Pendo track failed for ' + eventName, e);
  }
}
