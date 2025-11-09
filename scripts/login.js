// scripts/login.js
import http from 'k6/http';
import { SharedArray } from 'k6/data';
import { verify, pause, BASE_URL, headers } from './helpers.js';

const users = new SharedArray('users', () =>
  open('../data/users.csv').trim().split('\n').slice(1).map(line => {
    const [email, password] = line.split(',');
    return { email, password };
  })
);

export const options = {
  scenarios: {
    login_rate: {
      executor: 'constant-arrival-rate',
      rate: Number(__ENV.RATE || 10), // 10 req/seg
      timeUnit: '1s',
      duration: __ENV.DURATION || '1m',
      preAllocatedVUs: Number(__ENV.VUS || 10),
      maxVUs: Number(__ENV.MAX_VUS || 50),
    },
  },
  thresholds: {
    http_req_failed: ['rate<0.02'],
    http_req_duration: ['p(95)<1000'],
  },
};

export default function () {
  const u = users[Math.floor(Math.random() * users.length)];
  const res = http.post(`${BASE_URL}/api/login`, JSON.stringify(u), { headers: headers(true) });
  verify(res, 200, 'POST /api/login => 200');
  pause(100);
}
