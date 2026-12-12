import { SECTORS } from '@/lib/constants';

export function getSectorName(id: number): string {
  return SECTORS.find((s) => s.id === id)?.name ?? '';
}
