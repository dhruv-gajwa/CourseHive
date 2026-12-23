// Sends a Pendo Track Event when the Pendo agent is available in the browser.
// Tracking failures never interrupt the app flow.
export function trackPendoEvent(eventName: string, properties: { [key: string]: string | number | boolean } = {}) {
  try {
    if (typeof pendo !== 'undefined' && pendo && typeof pendo.track === 'function') {
      pendo.track(eventName, properties);
    }
  } catch (e) {
    console.error('Pendo track event failed', e);
  }
}
