import { VitestReporters } from '@cbnventures/nova/toolkit';
import { defineConfig } from 'vitest/config';

/**
 * Vitest Configuration.
 *
 * Exercises the Node.js helper scripts; Rust code is tested separately through
 * "cargo test".
 *
 * @since UNRELEASED
 */
export default defineConfig({
  test: {
    include: ['tests/**/*.test.ts'],
    passWithNoTests: true,
    globals: false,
    reporters: VitestReporters.options(),
    testTimeout: 30000, // 30 seconds.
  },
});
