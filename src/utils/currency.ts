import { CurrencyCode } from '../types';

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  rate: number;
  label: string;
  flag: string;
}

export const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  USD: { code: 'USD', symbol: '$', rate: 1, label: 'USD $', flag: 'US' },
  INR: { code: 'INR', symbol: '₹', rate: 84, label: 'INR ₹', flag: 'IN' },
  EUR: { code: 'EUR', symbol: '€', rate: 0.92, label: 'EUR €', flag: 'EU' },
  GBP: { code: 'GBP', symbol: '£', rate: 0.79, label: 'GBP £', flag: 'UK' },
};

export function formatPrice(priceUSD: number, currency: CurrencyCode): string {
  const config = CURRENCIES[currency];
  const converted = priceUSD * config.rate;

  if (currency === 'INR') {
    const rounded = Math.round(converted / 10) * 10;
    return `${config.symbol}${rounded.toLocaleString('en-IN')}`;
  }

  return `${config.symbol}${Math.round(converted).toLocaleString('en-US')}`;
}
