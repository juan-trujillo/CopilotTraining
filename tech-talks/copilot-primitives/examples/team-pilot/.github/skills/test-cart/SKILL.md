---
name: test-cart
description: Assess checkout-total test coverage, run the team pilot's Node checks, and propose a test for a coverage gap.
---

# Assess checkout tests

1. Inspect `src/cart.cjs` and `tests/cart.test.cjs`.
2. With terminal execution available and approved, run
   `node .github/skills/test-cart/scripts/run-checks.mjs` from the pilot root.
   The runner is in [scripts/run-checks.mjs](scripts/run-checks.mjs).
3. Report the actual command, exit status, and a useful coverage gap. Propose
   the smallest additional test and ask a human to approve it.
4. If the check cannot run, say so; do not invent output or approval.
