'use strict';

const { z } = require('zod');

const { DEFAULT_POLICY, VALID_POLICIES } = require('./constants');

const policySchema = z
  .string()
  .trim()
  .transform((value) => value.toLowerCase())
  .refine((value) => VALID_POLICIES.includes(value), {
    message: `permittedPolicies must be one of: ${VALID_POLICIES.join(', ')}`,
  });

const optionsSchema = z.object({
  permittedPolicies: z.string().trim().optional().default(DEFAULT_POLICY),
  setIfAbsent: z.boolean().optional().default(false),
});

function parsePolicy(value) {
  if (value === undefined || value === null) {
    return null;
  }

  const parsed = policySchema.safeParse(String(value));
  return parsed.success ? parsed.data : null;
}

function buildHeaderValue(value = DEFAULT_POLICY) {
  return policySchema.parse(String(value));
}

function isValidPolicy(value) {
  return parsePolicy(value) !== null;
}

function parseOptions(options = {}) {
  if (typeof options === 'string') {
    return {
      permittedPolicies: buildHeaderValue(options),
      setIfAbsent: false,
    };
  }

  const parsed = optionsSchema.parse(options || {});
  return {
    permittedPolicies: buildHeaderValue(parsed.permittedPolicies),
    setIfAbsent: parsed.setIfAbsent,
  };
}

module.exports = {
  parsePolicy,
  buildHeaderValue,
  isValidPolicy,
  parseOptions,
};
