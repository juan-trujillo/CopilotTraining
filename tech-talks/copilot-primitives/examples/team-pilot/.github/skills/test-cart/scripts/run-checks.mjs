import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../../../', import.meta.url));
const args = process.argv.slice(2);
if (args.length > 1 || (args.length === 1 && args[0] !== '--known-failure')) {
  console.error('Usage: node .github/skills/test-cart/scripts/run-checks.mjs [--known-failure]');
  process.exit(2);
}

const files = ['tests/cart.test.cjs'];
if (args[0] === '--known-failure') files.push('fixtures/known-failure.cjs');
const result = spawnSync(process.execPath, ['--test', ...files], {
  cwd: root,
  stdio: 'inherit',
});

if (result.error) {
  console.error(`Could not start Node test runner: ${result.error.message}`);
  process.exit(1);
}
if (result.signal) {
  console.error(`Node test runner terminated by signal: ${result.signal}`);
  process.exit(1);
}
process.exit(result.status ?? 1);
