const VISITOR_COOKIE_NAME = 'visitor_id';
const VISITOR_TRACKING_ENDPOINT = '/api/help';

type TrackingState = {
  mountCount: number;
  trackedPaths: Set<string>;
  restoreHistory?: () => void;
};

declare global {
  interface Window {
    __visitorTrackingState?: TrackingState;
  }
}

type TrackingPayload = {
  visitorId: string;
  pathname: string;
};

function getCookie(name: string) {
  if (typeof document === 'undefined') return '';

  return document.cookie
    .split('; ')
    .find((entry) => entry.startsWith(`${name}=`))
    ?.split('=')[1] || '';
}

function setCookie(name: string, value: string) {
  if (typeof document === 'undefined') return;

  const secureFlag = window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${name}=${value}; Path=/; Max-Age=31536000; SameSite=Lax${secureFlag}`;
}

function createVisitorId() {
  return crypto.randomUUID();
}

function getOrCreateVisitorId() {
  const existingVisitorId = getCookie(VISITOR_COOKIE_NAME);
  if (existingVisitorId) return existingVisitorId;

  const visitorId = createVisitorId();
  setCookie(VISITOR_COOKIE_NAME, visitorId);
  return visitorId;
}

function truncate(value: string, maxLength: number) {
  return value.length > maxLength ? value.slice(0, maxLength) : value;
}

async function postVisit(payload: TrackingPayload) {
  const body = JSON.stringify(payload);

  try {
    if (typeof navigator !== 'undefined' && navigator.sendBeacon) {
      const sent = navigator.sendBeacon(
        VISITOR_TRACKING_ENDPOINT,
        new Blob([body], { type: 'application/json' })
      );

      if (sent) return;
    }

    await fetch(VISITOR_TRACKING_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body,
      keepalive: true,
      credentials: 'same-origin',
    });
  } catch {
    // Tracking must never block or break the page.
  }
}

function trackPath(visitorId: string, pathname: string, state: TrackingState) {
  const normalizedPath = pathname || '/';

  if (state.trackedPaths.has(normalizedPath)) return;
  state.trackedPaths.add(normalizedPath);

  void postVisit({
    visitorId,
    pathname: truncate(normalizedPath, 1024),
  });
}

export function startVisitorTracking() {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return () => undefined;
  }

  const state = (window.__visitorTrackingState ??= {
    mountCount: 0,
    trackedPaths: new Set<string>(),
  });

  state.mountCount += 1;

  const visitorId = getOrCreateVisitorId();
  let currentPathname = window.location.pathname || '/';

  trackPath(visitorId, currentPathname, state);

  const onLocationChange = () => {
    const nextPathname = window.location.pathname || '/';
    if (nextPathname === currentPathname) return;

    const previousPathname = currentPathname;
    currentPathname = nextPathname;
    trackPath(visitorId, nextPathname, state);
  };

  const originalPushState = history.pushState;
  const originalReplaceState = history.replaceState;

  history.pushState = function (...args) {
    const result = originalPushState.apply(this, args as Parameters<History['pushState']>);
    onLocationChange();
    return result;
  };

  history.replaceState = function (...args) {
    const result = originalReplaceState.apply(this, args as Parameters<History['replaceState']>);
    onLocationChange();
    return result;
  };

  window.addEventListener('popstate', onLocationChange);
  window.addEventListener('hashchange', onLocationChange);

  state.restoreHistory = () => {
    history.pushState = originalPushState;
    history.replaceState = originalReplaceState;
    window.removeEventListener('popstate', onLocationChange);
    window.removeEventListener('hashchange', onLocationChange);
  };

  return () => {
    state.mountCount = Math.max(0, state.mountCount - 1);

    if (state.mountCount === 0) {
      state.restoreHistory?.();
      state.restoreHistory = undefined;
    }
  };
}