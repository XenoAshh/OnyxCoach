const HOSTED_CLOUD_RUN_API = 'https://onyx-coach.cloud.run';

export function isNativeAppOrigin(): boolean {
  if (typeof window === 'undefined') return false;
  const proto = window.location.protocol;
  const host = window.location.hostname;
  return (
    proto === 'capacitor:' ||
    proto === 'file:' ||
    (host === 'localhost' && proto === 'https:') ||
    Boolean((window as unknown as { Capacitor?: { isNativePlatform?: () => boolean } }).Capacitor?.isNativePlatform?.())
  );
}

export function apiUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return isNativeAppOrigin() ? `${HOSTED_CLOUD_RUN_API}${normalized}` : normalized;
}
