import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  scenarios: {
    steady_load: {
      executor: 'constant-arrival-rate',
      rate: Number(__ENV.RATE || 30), 
      timeUnit: '1s',
      duration: __ENV.DURATION || '2m',
      preAllocatedVUs: Number(__ENV.PREALLOC || 20),
      maxVUs: Number(__ENV.MAX_VUS || 100),
    },
  },
  thresholds: {
    http_req_failed:   ['rate<0.01'],
    http_req_duration: ['p(95)<1000'],
  },
};

const BASE = __ENV.BASE_URL || 'https://test-api.k6.io';

export default function () {
  const r = http.get(`${BASE}/public/crocodiles/`);
  check(r, {
    '200 OK':     (x) => x.status === 200,
    'json body':  () => (r.headers['Content-Type'] || '').includes('application/json'),
  });
  sleep(0.05);
}

export function handleSummary(data) {
  return {
    'results/latest-summary.json': JSON.stringify(data, null, 2),
    'results/latest-summary.txt':
      `p95: ${data.metrics.http_req_duration.values['p(95)']} ms\n` +
      `fail rate: ${data.metrics.http_req_failed.values.rate}\n` +
      `iterations: ${data.metrics.iterations.values.count}\n`,
  };
}
