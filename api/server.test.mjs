import assert from 'node:assert/strict';
import { resolveKey, readData } from './server.mjs';

// path -> data-file key (trailing segments and userId collapse away)
assert.equal(resolveKey('/api/v1/users/7/create'), 'v1/users/create');
assert.equal(resolveKey('/api/v1/products/p-1/read'), 'v1/products/read');
assert.equal(resolveKey('/api/v1/tables/t/delete/'), 'v1/tables/delete');
assert.equal(resolveKey('/api/v1/1/7/update'), 'v1/1/update');
assert.equal(resolveKey('/api/v1/1/anything'), null);
assert.equal(resolveKey('/api/v1/login'), 'v1/login');
assert.equal(resolveKey('/api/v1/register/step2'), 'v1/register');
assert.equal(resolveKey('/api/v2/login'), 'v2/login');
assert.equal(resolveKey('/api/v2/register'), 'v2/register');
assert.equal(resolveKey('/api/v2/users/42/create'), 'v2/users/create');
assert.equal(resolveKey('/api/v2/users/abc-123/delete'), 'v2/users/delete');

assert.equal(resolveKey('/api/v3/unknown'), null);
assert.equal(resolveKey('/not-api'), null);

// every resolvable route has a loadable data file
for (const key of [
  'v1/login', 'v1/register',
  'v1/1/create',
  'v1/1/update',
  'v1/1/read',
  'v1/1/delete',
  'v1/2/create',
  'v1/2/update',
  'v1/2/read',
  'v1/2/delete',
  'v1/3/create',
  'v1/3/update',
  'v1/3/read',
  'v1/3/delete',
  'v1/users/create',
  'v1/users/update',
  'v1/users/read',
  'v1/users/delete',
  'v1/products/create',
  'v1/products/update',
  'v1/products/read',
  'v1/products/delete',
  'v1/tables/create',
  'v1/tables/update',
  'v1/tables/read',
  'v1/tables/delete',
  'v2/login', 'v2/register',
  'v2/users/create', 'v2/users/update', 'v2/users/read', 'v2/users/delete',
]) {
  const body = await readData(key);
  assert.equal(body.status, 'ok');
}

console.log('server.mjs routing + data files: all assertions passed');
