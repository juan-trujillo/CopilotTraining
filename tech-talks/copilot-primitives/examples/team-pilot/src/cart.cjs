'use strict';

function checkoutTotal(subtotalCents, discountPercent) {
  if (!Number.isSafeInteger(subtotalCents) || subtotalCents < 0) {
    throw new RangeError('subtotal must be nonnegative integer cents');
  }
  if (!Number.isInteger(discountPercent) || discountPercent < 0 || discountPercent > 100) {
    throw new RangeError('discount must be an integer from 0 to 100');
  }
  // Avoid floating-point arithmetic and unsafe intermediate multiplication.
  const discount = Math.floor(subtotalCents / 100) * discountPercent
    + Math.floor((subtotalCents % 100) * discountPercent / 100);
  return subtotalCents - discount;
}

module.exports = { checkoutTotal };
