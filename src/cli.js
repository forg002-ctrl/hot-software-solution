#!/usr/bin/env node

import { solve } from './solver.js';

const validateArgs = (args) => {
  if (args.length !== 3) {
    return { valid: false, error: 'Usage: node cli.js <a> <b> <c>' };
  }

  try {
    const a = BigInt(args[0]);
    const b = BigInt(args[1]);
    const c = BigInt(args[2]);

    if (a <= 0n || b <= 0n || c <= 0n) {
      return { valid: false, error: 'All arguments must be positive integers' };
    }

    return { valid: true, values: { a, b, c } };
  } catch {
    return { valid: false, error: 'All arguments must be valid integers' };
  }
};

const main = () => {
  const args = process.argv.slice(2);
  const validation = validateArgs(args);

  if (!validation.valid) {
    console.error(`Error: ${validation.error}`);
    process.exit(1);
  }

  const { a, b, c } = validation.values;
  const result = solve(a, b, c);

  console.log(result ? 'YES' : 'NO');
  process.exit(0);
};

main();
