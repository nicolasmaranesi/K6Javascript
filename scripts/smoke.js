import http from 'k6/http';
import { verify, pause, BASE_URL, headers } from './helpers.js';

export const options = {
  vus: Number(__ENV.VUS || 2),
  duration: __ENV.DURATION || '15s',
  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<800'],
  },
};

export default function () {
  const res = http.get(`${BASE_URL}/api/users?page=2`, { headers: headers(false) });
  verify(res, 200, 'GET /api/users => 200');
  pause(250);
}

export function handleSummary(data) {
  return {
    'results/latest-summary.json': JSON.stringify(data, null, 2),
    'results/latest-summary.txt':
      `p95: ${data.metrics.http_req_duration.values['p(95)']} ms\n` +
      `fail rate: ${data.metrics.http_req_failed.values.rate}\n`,
  };
}
