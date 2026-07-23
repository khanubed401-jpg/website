import { CurrencyCode, CurrencyConfig } from '../types';

export const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  USD: { code: 'USD', symbol: '$', rate: 1, prefix: '$' },
  INR: { code: 'INR', symbol: '₹', rate: 83.5, prefix: '₹' },
  PKR: { code: 'PKR', symbol: '₨', rate: 278.0, prefix: 'PKR ' },
  GBP: { code: 'GBP', symbol: '£', rate: 0.79, prefix: '£' },
  EUR: { code: 'EUR', symbol: '€', rate: 0.92, prefix: '€' },
};

export function formatPrice(amountInUSD: number, currencyCode: CurrencyCode = 'USD'): string {
  const config = CURRENCIES[currencyCode] || CURRENCIES.USD;
  const converted = Math.round(amountInUSD * config.rate);
  return `${config.prefix}${converted.toLocaleString()}`;
}
