export function track(event: string, props?: Record<string, string>) {
  if (typeof navigator === "undefined" || navigator.doNotTrack === "1" || navigator.globalPrivacyControl) return;
  window.goatcounter?.count({ path: `/event/${event}`, title: props ? JSON.stringify(props) : event, event: true });
}
declare global {
  interface Navigator { globalPrivacyControl?: boolean }
  interface Window { goatcounter?: { count: (data: object) => void } }
}
