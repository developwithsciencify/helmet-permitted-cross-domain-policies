'use strict';

const { HEADER_NAME, DEFAULT_POLICY, VALID_POLICIES } = require('./constants');
const { applyHeader } = require('./helpers');
const { permittedCrossDomainPolicies } = require('./middleware');
const {
  parsePolicy,
  buildHeaderValue,
  isValidPolicy,
} = require('./validation');

module.exports = permittedCrossDomainPolicies;
module.exports.permittedCrossDomainPolicies = permittedCrossDomainPolicies;
module.exports.HEADER_NAME = HEADER_NAME;
module.exports.DEFAULT_POLICY = DEFAULT_POLICY;
module.exports.VALID_POLICIES = VALID_POLICIES;
module.exports.validPolicies = VALID_POLICIES;
module.exports.parsePolicy = parsePolicy;
module.exports.isValidPolicy = isValidPolicy;
module.exports.buildHeaderValue = buildHeaderValue;
module.exports.applyHeader = applyHeader;
