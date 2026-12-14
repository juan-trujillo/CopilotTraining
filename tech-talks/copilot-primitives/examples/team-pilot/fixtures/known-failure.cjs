'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { checkoutTotal } = require('../src/cart.cjs');

// Deliberately incorrect expectation: the actual discounted total is 800.
test('known failing expectation demonstrates the nonzero failure path', () => {
  assert.equal(checkoutTotal(1000, 20), 700);
});
