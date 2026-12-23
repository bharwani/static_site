// "Run API tests" button: fires real fetch() requests at the /api endpoints (same origin)
// and logs pass/fail. Requests hit the network — watch them in DevTools' Network tab.
// Needs a server that routes /api (run `node api/server.mjs`, then open http://localhost:8935/).

const ENDPOINTS = [
  { method: 'POST', path: '/api/v1/1/{id}/create' },
  { method: 'PUT', path: '/api/v1/1/{id}/update' },
  { method: 'GET', path: '/api/v1/1/{id}/read' },
  { method: 'DELETE', path: '/api/v1/1/{id}/delete' },
  { method: 'POST', path: '/api/v1/2/{id}/create' },
  { method: 'PUT', path: '/api/v1/2/{id}/update' },
  { method: 'GET', path: '/api/v1/2/{id}/read' },
  { method: 'DELETE', path: '/api/v1/2/{id}/delete' },
  { method: 'POST', path: '/api/v1/3/{id}/create' },
  { method: 'PUT', path: '/api/v1/3/{id}/update' },
  { method: 'GET', path: '/api/v1/3/{id}/read' },
  { method: 'DELETE', path: '/api/v1/3/{id}/delete' },
  { method: 'POST', path: '/api/v1/users/{id}/create' },
  { method: 'PUT', path: '/api/v1/users/{id}/update' },
  { method: 'GET', path: '/api/v1/users/{id}/read' },
  { method: 'DELETE', path: '/api/v1/users/{id}/delete' },
  { method: 'POST', path: '/api/v1/products/{id}/create' },
  { method: 'PUT', path: '/api/v1/products/{id}/update' },
  { method: 'GET', path: '/api/v1/products/{id}/read' },
  { method: 'DELETE', path: '/api/v1/products/{id}/delete' },
  { method: 'POST', path: '/api/v1/tables/{id}/create' },
  { method: 'PUT', path: '/api/v1/tables/{id}/update' },
  { method: 'GET', path: '/api/v1/tables/{id}/read' },
  { method: 'DELETE', path: '/api/v1/tables/{id}/delete' },
  { method: 'POST', path: '/api/v1/login' },
  { method: 'POST', path: '/api/v1/register' },
  { method: 'POST', path: '/api/v2/login' },
  { method: 'POST', path: '/api/v2/register' },
  { method: 'POST', path: '/api/v2/users/{id}/create' },
  { method: 'PUT', path: '/api/v2/users/{id}/update' },
  { method: 'GET', path: '/api/v2/users/{id}/read' },
  { method: 'DELETE', path: '/api/v2/users/{id}/delete' },
  { method: 'HEAD', path: '/api' },
  { method: 'OPTIONS', path: '/api' },
  { method: 'PATCH', path: '/api' },
];

const btn = document.getElementById('runApiTestsBtn');
const countdownEl = document.getElementById('apiTestCountdown');
const outputEl = document.getElementById('apiTestOutput');

function notify(message) {
  if (!('Notification' in window)) {
    alert(message);
    return;
  }
  if (Notification.permission === 'granted') {
    new Notification(message);
  } else if (Notification.permission !== 'denied') {
    Notification.requestPermission().then((perm) => {
      if (perm === 'granted') new Notification(message);
      else alert(message);
    });
  } else {
    alert(message);
  }
}

btn.addEventListener('click', async () => {
  const input = prompt('How many requests per endpoint?', '1');
  if (input === null) return;

  const count = Math.max(1, parseInt(input, 10) || 1);
  const userId = `user-${10 + Math.floor(Math.random() * 90)}`; // one random id per run
  const total = ENDPOINTS.length * count;
  let remaining = total;
  let passed = 0;

  btn.disabled = true;
  outputEl.replaceChildren();
  countdownEl.textContent = `Running ${total} requests... ${remaining} remaining`;

  for (const { method, path } of ENDPOINTS) {
    for (let i = 0; i < count; i++) {
      const url = `${path.replace('{id}', userId)}?r=${Math.floor(Math.random() * 1_000_000)}`;
      let ok = false;
      let status = 0;
      try {
        const res = await fetch(url, { method });
        status = res.status;
        ok = res.ok;
      } catch {
        ok = false;
      }

      if (ok) passed++;
      remaining--;
      countdownEl.textContent = `Running... ${remaining} of ${total} remaining`;

      const row = document.createElement('div');
      row.className = `api-test-row ${ok ? 'pass' : 'fail'}`;
      row.textContent = `${ok ? 'PASS' : 'FAIL'} ${method} ${url} -> ${status}`;
      outputEl.appendChild(row);
    }
  }

  countdownEl.textContent = `Done: ${passed}/${total} passed`;
  btn.disabled = false;
  notify(`API tests complete: ${passed}/${total} passed`);
});
