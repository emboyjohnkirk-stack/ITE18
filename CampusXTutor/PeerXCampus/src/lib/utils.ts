// Currency converter - USD to PHP
const USD_TO_PHP = 56.50; // Approximate exchange rate

export function formatCurrency(amount: number): string {
  return `₱${(amount * USD_TO_PHP).toFixed(2)}`;
}

export function convertUSDtoPHP(amount: number): number {
  return amount * USD_TO_PHP;
}
