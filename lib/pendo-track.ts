type TrackProperties = Record<string, string | number | boolean>

// Sends a Pendo Track Event from the browser. The Pendo agent attaches the
// current visitor and account, so they are never passed as properties.
// Tracking failures are swallowed so they never break the app flow.
export function trackEvent(name: string, properties?: TrackProperties) {
  if (typeof pendo === 'undefined') return
  try {
    pendo.track(name, properties)
  } catch (err) {
    console.warn('Pendo track failed', err)
  }
}
