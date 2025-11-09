// /work/scripts/stress.js
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '30s', target: 20 },
    { duration: '60s', target: 50 },
    { duration: '30s', target: 10 },
    { duration: '10s', target: 0 },
  ],
  thresholds: {
    http_req_failed: ['rate<0.02'],
    http_req_duration: ['p(95)<1200'],
  },
};

const BASE = __ENV.BASE_URL || 'https://test-api.k6.io';

export default function () {
  const r = http.get(`${BASE}/public/crocodiles/1/`, {
    headers: { Accept: 'application/json' },
  });

  const ctype = (r.headers['Content-Type'] || '').toLowerCase();
  const isJSON = ctype.includes('application/json');

  let body = null;
  if (isJSON) {
    try { body = r.json(); } catch (_) {  }
  } else if (__ITER === 0) {
    console.warn(`Non-JSON response (status ${r.status}): ${r.body.slice(0, 120)}...`);
  }

  check(r, {
    '200 ok': x => x.status === 200,
    'content-type json': _ => isJSON,
    'body has id': _ => isJSON && body && !!body.id,
  });

  sleep(0.1);
}

export function handleSummary(data) {
  return { 'results/latest-summary.json': JSON.stringify(data, null, 2) };
}
