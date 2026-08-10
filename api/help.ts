type TrackRequestBody = {
  visitorId?: string;
  pathname?: string;
};

function getHeaderValue(headers: Headers | Record<string, string | string[] | undefined>, name: string) {
  const value = headers instanceof Headers ? headers.get(name) : headers[name.toLowerCase()];
  if (Array.isArray(value)) return value[0] || '';
  return value || '';
}

function normalizeText(value: unknown, maxLength: number) {
  if (typeof value !== 'string') return '';
  const trimmed = value.trim();
  return trimmed.length > maxLength ? trimmed.slice(0, maxLength) : trimmed;
}

function normalizeIp(value: string) {
  const ip = value.split(',')[0]?.trim() || '';
  if (!ip) return null;

  const normalizedIp = ip.replace(/^\[(.*)\]$/, '$1');
  const isIpv4 = /^\d{1,3}(?:\.\d{1,3}){3}$/.test(normalizedIp)
    && normalizedIp.split('.').every((segment) => Number(segment) >= 0 && Number(segment) <= 255);
  const isIpv6 = /^[0-9a-f:]+$/i.test(normalizedIp) && normalizedIp.includes(':');

  return isIpv4 || isIpv6 ? normalizedIp : null;
}

function getRequestIp(req: any) {
  const forwardedIp =
    getHeaderValue(req.headers, 'x-forwarded-for') ||
    getHeaderValue(req.headers, 'x-vercel-forwarded-for') ||
    getHeaderValue(req.headers, 'x-real-ip');

  const socketIp =
    req.socket?.remoteAddress ||
    req.connection?.remoteAddress ||
    req?.ip ||
    '';

  return normalizeIp(forwardedIp) || normalizeIp(socketIp) || null;
}

function isUuid(value: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}

function parseBody(body: unknown): TrackRequestBody {
  if (!body) return {};
  if (typeof body === 'string') {
    try {
      return JSON.parse(body) as TrackRequestBody;
    } catch {
      return {};
    }
  }

  if (typeof body === 'object') {
    return body as TrackRequestBody;
  }

  return {};
}

function getRequestOrigin(req: any) {
  const forwardedProto = normalizeText(getHeaderValue(req.headers, 'x-forwarded-proto'), 32) || 'https';
  const forwardedHost = normalizeText(getHeaderValue(req.headers, 'x-forwarded-host'), 255);
  const host = forwardedHost || normalizeText(getHeaderValue(req.headers, 'host'), 255);

  return host ? `${forwardedProto}://${host}` : '';
}

function isSameOriginRequest(req: any) {
  const requestOrigin = getRequestOrigin(req);
  if (!requestOrigin) return false;

  const originHeader = normalizeText(getHeaderValue(req.headers, 'origin'), 255);
  if (originHeader) return originHeader === requestOrigin;

  const refererHeader = normalizeText(getHeaderValue(req.headers, 'referer'), 2048);
  if (!refererHeader) return false;

  try {
    return new URL(refererHeader).origin === requestOrigin;
  } catch {
    return false;
  }
}

function createUuid() {
  const cryptoApi = globalThis as unknown as {
    crypto?: {
      randomUUID?: () => string;
    };
  };

  if (cryptoApi.crypto?.randomUUID) {
    return cryptoApi.crypto.randomUUID();
  }

  return `00000000-0000-4000-8000-${Math.random().toString(16).slice(2, 14).padEnd(12, '0')}`;
}

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).end();
    return;
  }

  if (!isSameOriginRequest(req)) {
    res.status(204).end();
    return;
  }

  const contentType = normalizeText(getHeaderValue(req.headers, 'content-type'), 128).toLowerCase();
  if (contentType && !contentType.includes('application/json') && !contentType.includes('text/plain')) {
    res.status(204).end();
    return;
  }

  const runtimeProcess = globalThis as unknown as {
    process?: {
      env?: Record<string, string | undefined>;
    };
  };

  const supabaseUrl = normalizeText(runtimeProcess.process?.env?.SUPABASE_URL, 200);
  const serviceRoleKey = normalizeText(runtimeProcess.process?.env?.SUPABASE_SERVICE_ROLE_KEY, 4096);

  if (!supabaseUrl || !serviceRoleKey) {
    console.error('Visitor tracking is missing Supabase configuration.');
    res.status(204).end();
    return;
  }

  const body = parseBody(req.body);
  const visitorIdCandidate = normalizeText(body.visitorId, 64);
  const visitorId = visitorIdCandidate && isUuid(visitorIdCandidate) ? visitorIdCandidate : createUuid();
  const pathname = normalizeText(body.pathname, 1024);

  if (!pathname) {
    res.status(204).end();
    return;
  }

  const userAgent = normalizeText(getHeaderValue(req.headers, 'user-agent'), 1024);
  const ipAddress = getRequestIp(req);
  const country = normalizeText(getHeaderValue(req.headers, 'x-vercel-ip-country'), 64);
  const region = normalizeText(
    getHeaderValue(req.headers, 'x-vercel-ip-country-region') ||
      getHeaderValue(req.headers, 'x-vercel-ip-region'),
    128
  );
  const city = normalizeText(getHeaderValue(req.headers, 'x-vercel-ip-city'), 128);

  const response = await fetch(`${supabaseUrl.replace(/\/$/, '')}/rest/v1/visitor_logs`, {
    method: 'POST',
    headers: {
      apikey: serviceRoleKey,
      authorization: `Bearer ${serviceRoleKey}`,
      'content-type': 'application/json',
      prefer: 'return=minimal',
    },
    body: JSON.stringify([
      {
        id: createUuid(),
        visitor_id: visitorId,
        ip_address: ipAddress,
        country: country || null,
        region: region || null,
        city: city || null,
        pathname,
        user_agent: userAgent || null,
      },
    ]),
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error('Failed to write visitor log.', response.status, errorText);
    res.status(500).end();
    return;
  }

  res.status(204).end();
}