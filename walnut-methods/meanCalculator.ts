import type { WalnutBaseContext } from './walnut';

/** @walnut_method
 * name: Mean Calculator
 * description: Find the arithmetic mean of ${numbers} and store it in $[mean]
 * actionType: custom_mean_calculator
 * context: shared
 * needsLocator: false
 * category: Data Processing
 */
export async function meanCalculator(ctx: WalnutBaseContext) {
  // Provide numbers as a comma-separated list, for example: 2, 4, 6.
  const values = ctx.args[0].split(',').map((value) => value.trim());
  const numbers = values.map(Number);

  if (values.some((value) => value === '') || numbers.some((value) => !Number.isFinite(value))) {
    throw new Error('Provide a comma-separated list of finite numbers.');
  }

  const mean = numbers.reduce((sum, value) => sum + value, 0) / numbers.length;
  ctx.setVariable(ctx.args[1], mean);
}
