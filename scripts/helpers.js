import http from 'k6/http';
import { check, sleep } from 'k6';

export const BASE_URL = __ENV.BASE_URL || 'https://reqres.in';

export function headers(json = true) {
  const h = {};
  if (json) h['Content-Type'] = 'application/json';
  const token = __ENV.TOKEN;
  if (token) h['Authorization'] = `Bearer ${token}`;
  return h;
}

export function verify(resp, expected = 200, label = 'status OK') {
  check(resp, {
    [label]: r => r.status === expected,
    'p95 < 800ms': r => r.timings.duration < 800,
  });
}

export function pause(ms = 300) {
  sleep(ms / 1000);
}
