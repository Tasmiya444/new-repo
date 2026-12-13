import type { WalnutWebContext } from './walnut';

/** @walnut_method
 * name: Generate Random Country
 * description: Generate a random country name and store it in $[country]
 * actionType: custom_generate_random_country
 * context: web
 * needsLocator: false
 * category: Data Processing
 */
export async function generateRandomCountry(ctx: WalnutWebContext) {
  const country = await ctx.evaluate(`(() => {
    const countries = [
      'Argentina', 'Australia', 'Brazil', 'Canada', 'China',
      'Egypt', 'France', 'Germany', 'India', 'Indonesia',
      'Italy', 'Japan', 'Kenya', 'Mexico', 'New Zealand',
      'Nigeria', 'Norway', 'South Africa', 'Spain', 'United Kingdom',
      'United States'
    ];
    return countries[Math.floor(Math.random() * countries.length)];
  })()`);

  ctx.setVariable(ctx.args[0], country);
}
