'use strict';

const HEADER_NAME = 'X-Permitted-Cross-Domain-Policies';
const DEFAULT_POLICY = 'none';
const VALID_POLICIES = Object.freeze([
  'none',
  'master-only',
  'by-content-type',
  'by-ftp-filename',
  'all',
]);

module.exports = {
  HEADER_NAME,
  DEFAULT_POLICY,
  VALID_POLICIES,
};
