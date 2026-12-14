import { COLLECTIONS } from './fields';

const VALID = new Set(COLLECTIONS);

export function isValidCollection(name: string): boolean {
  return VALID.has(name);
}
