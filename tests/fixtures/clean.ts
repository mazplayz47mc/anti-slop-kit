import { logger } from './logger';

async function fetchItems(limit: number): Promise<Item[]> {
  const res = await fetch(`/api/items?limit=${limit}`);
  if (!res.ok) throw new Error(`items failed: ${res.status}`);
  return res.json();
}

try {
  const items = await fetchItems(50);
  logger.info(`received ${items.length} items`);
  return items;
} catch (err) {
  logger.error('items load failed', err);
  throw err;
}
