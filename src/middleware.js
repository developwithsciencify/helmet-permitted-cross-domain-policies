'use strict';

const { applyHeader } = require('./helpers');
const { parseOptions } = require('./validation');

function permittedCrossDomainPolicies(options = {}) {
  const resolved = parseOptions(options);

  return function permittedCrossDomainPoliciesMiddleware(req, res, next) {
    applyHeader(res, resolved.permittedPolicies, {
      setIfAbsent: resolved.setIfAbsent,
    });

    if (typeof next === 'function') {
      next();
    }

    return resolved.permittedPolicies;
  };
}

module.exports = {
  permittedCrossDomainPolicies,
};
