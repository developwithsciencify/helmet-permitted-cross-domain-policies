'use strict';

const assert = require('assert');

const permittedCrossDomainPolicies = require('./index');
const {
  HEADER_NAME,
  DEFAULT_POLICY,
  VALID_POLICIES,
  applyHeader,
  buildHeaderValue,
  isValidPolicy,
  parsePolicy,
} = require('./index');

function createResponse() {
  const headers = {};

  return {
    headers,
    setHeader(name, value) {
      headers[name] = value;
    },
    getHeader(name) {
      return headers[name];
    },
  };
}

async function main() {
  assert.strictEqual(DEFAULT_POLICY, 'none');
  assert.ok(VALID_POLICIES.includes('master-only'));
  assert.strictEqual(buildHeaderValue('Master-Only'), 'master-only');
  assert.strictEqual(parsePolicy(' ALL '), 'all');
  assert.strictEqual(parsePolicy('invalid'), null);
  assert.strictEqual(isValidPolicy('by-content-type'), true);
  assert.strictEqual(isValidPolicy('unsafe'), false);

  const res = createResponse();
  applyHeader(res, 'master-only');
  assert.strictEqual(res.getHeader(HEADER_NAME), 'master-only');

  const alreadySet = createResponse();
  alreadySet.setHeader(HEADER_NAME, 'all');
  applyHeader(alreadySet, 'none', { setIfAbsent: true });
  assert.strictEqual(alreadySet.getHeader(HEADER_NAME), 'all');

  const middlewareRes = createResponse();
  let nextCalled = false;
  const middleware = permittedCrossDomainPolicies({
    permittedPolicies: 'by-content-type',
    setIfAbsent: true,
  });
  const returnedPolicy = middleware({}, middlewareRes, () => {
    nextCalled = true;
  });

  assert.strictEqual(returnedPolicy, 'by-content-type');
  assert.strictEqual(nextCalled, true);
  assert.strictEqual(middlewareRes.getHeader(HEADER_NAME), 'by-content-type');

  assert.throws(
    () => permittedCrossDomainPolicies({ permittedPolicies: 'not-real' }),
    /permittedPolicies must be one of/
  );

  assert.throws(() => applyHeader(null, 'none'), /res is required/);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
