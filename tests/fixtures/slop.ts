import { logger } from './logger';

const data: any = JSON.parse(input);          // C01 any
console.log('fetched', data);                  // C02 console.log non-test

try {
  await risky();
} catch {                                       // C03 empty catch
  // nothing
}

fetch('/api').then(() => {}).catch(() => {});  // C03 silent .catch

export function processItems(items: any[]): any { return items; } // C01 any x2
