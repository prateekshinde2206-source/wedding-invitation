import { NextResponse } from 'next/server';

// Sliding-window IP rate limiter with automatic memory cap & cleanup
const RATE_WINDOW_MS = 60 * 1000; // 1 minute
const MAX_REQUESTS_PER_WINDOW = 100;
const MAX_TRACKED_IPS = 5000;

const ipHits = new Map();

// Common automated vulnerability scanner & exploit probe paths
const BLOCKED_PROBE_PATTERNS = [
  /\.env/i,
  /\.git/i,
  /wp-admin/i,
  /wp-login/i,
  /wp-content/i,
  /phpmyadmin/i,
  /xmlrpc\.php/i,
  /\.php$/i,
  /\.asp$/i,
  /\.aspx$/i,
  /\/etc\/passwd/i,
];

function getClientIp(request) {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  const realIp = request.headers.get('x-real-ip');
  if (realIp) return realIp.trim();
  return 'unknown';
}

function cleanupOldEntries(now) {
  if (ipHits.size <= MAX_TRACKED_IPS) return;
  for (const [ip, entry] of ipHits.entries()) {
    if (now - entry.windowStart > RATE_WINDOW_MS) {
      ipHits.delete(ip);
    }
  }
}

export function middleware(request) {
  const { pathname, search } = request.nextUrl;

  // 1. Block oversized URLs (helps prevent buffer/header abuse)
  if ((pathname + search).length > 2048) {
    return new NextResponse('URI Too Long', { status: 414 });
  }

  // 2. Block common exploit & vulnerability scanner probes immediately
  if (BLOCKED_PROBE_PATTERNS.some((rx) => rx.test(pathname))) {
    return new NextResponse('Forbidden', { status: 403 });
  }

  // 3. Apply per-IP sliding-window rate limiting
  const now = Date.now();
  cleanupOldEntries(now);

  const ip = getClientIp(request);
  const record = ipHits.get(ip);

  if (!record || now - record.windowStart > RATE_WINDOW_MS) {
    ipHits.set(ip, { count: 1, windowStart: now });
  } else {
    record.count += 1;
    if (record.count > MAX_REQUESTS_PER_WINDOW) {
      const retryAfterSec = Math.ceil((RATE_WINDOW_MS - (now - record.windowStart)) / 1000);
      return new NextResponse('Too Many Requests — please wait a moment and try again.', {
        status: 429,
        headers: {
          'Retry-After': String(Math.max(1, retryAfterSec)),
          'X-RateLimit-Limit': String(MAX_REQUESTS_PER_WINDOW),
          'X-RateLimit-Remaining': '0',
        },
      });
    }
  }

  const current = ipHits.get(ip);
  const remaining = Math.max(0, MAX_REQUESTS_PER_WINDOW - (current?.count || 1));

  const response = NextResponse.next();
  response.headers.set('X-RateLimit-Limit', String(MAX_REQUESTS_PER_WINDOW));
  response.headers.set('X-RateLimit-Remaining', String(remaining));
  return response;
}

// Run middleware on page & API routes, skipping static files for fast asset delivery
export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|images/|fonts/).*)'],
};
