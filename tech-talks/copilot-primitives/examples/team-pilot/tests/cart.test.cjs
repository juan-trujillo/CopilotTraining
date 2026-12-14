'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { checkoutTotal } = require('../src/cart.cjs');

test('applies a percentage discount in cents', () => {
  assert.equal(checkoutTotal(1000, 20), 800);
});

test('accepts a zero subtotal', () => {
  assert.equal(checkoutTotal(0, 20), 0);
});

test('rejects a negative subtotal', () => {
  assert.throws(() => checkoutTotal(-1, 20), RangeError);
});
