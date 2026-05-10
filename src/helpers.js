'use strict';

const { HEADER_NAME, DEFAULT_POLICY } = require('./constants');
const { buildHeaderValue } = require('./validation');

function applyHeader(res, policy = DEFAULT_POLICY, options = {}) {
  if (!res) {
    throw new Error('res is required');
  }

  const headerValue = buildHeaderValue(policy);
  const setIfAbsent = Boolean(options.setIfAbsent);

  if (setIfAbsent && typeof res.getHeader === 'function' && res.getHeader(HEADER_NAME)) {
    return res.getHeader(HEADER_NAME);
  }

  if (typeof res.setHeader === 'function') {
    res.setHeader(HEADER_NAME, headerValue);
    return headerValue;
  }

  if (!res.headers || typeof res.headers !== 'object') {
    throw new Error('res must support setHeader() or expose a headers object');
  }

  res.headers[HEADER_NAME] = headerValue;
  return headerValue;
}

module.exports = {
  applyHeader,
};
