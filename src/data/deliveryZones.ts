export interface DeliveryTier {
  fee: number;
  label: string;
  neighborhoods: string[];
}

export const OTHER_NEIGHBORHOOD_VALUE = 'Outro bairro (taxa a confirmar)';

export const DELIVERY_TIERS: DeliveryTier[] = [
  {
    fee: 5,
    label: 'Taxa de R$ 5,00',
    neighborhoods: [
      'Cabral',
      'Campinas',
      'Campo Santo Antônio',
      'Centro',
      'Córrego da Ilha',
      'Esplanada',
      'Fidalgo',
      'Francisco de Moura',
      'Gaia',
      'Mangabeiras',
      'Mangueiras',
      'Morada da Serra',
      'Morro da Cruz',
      'Nossa Senhora do Ó',
      'Siderúrgica',
      'Terra Santa',
      'Vila Esperança',
      'Vila Michel',
      'Vila Santa Cruz',
    ],
  },
  {
    fee: 6,
    label: 'Taxa de R$ 6,00',
    neighborhoods: [
      'Adelmolândia 1',
      'Adelmolândia 2',
      'Arraial Velho',
      'Caieiras',
      'Catita',
      'Fogo Apagou',
      'Galego',
      'Paciência',
      'São Francisco',
      'Vila Real',
    ],
  },
  {
    fee: 8,
    label: 'Taxa de R$ 8,00',
    neighborhoods: [
      'Pompeu',
      'Roça Grande',
      'Rosário 1',
      'Rosário 2',
      'Rosário 3',
    ],
  },
];

import type { DeliveryZone } from '../types.ts';

export type DeliveryNeighborhoodOption = DeliveryZone;

export const SORTED_DELIVERY_NEIGHBORHOODS: DeliveryZone[] = DELIVERY_TIERS.flatMap((tier) =>
  tier.neighborhoods.map((name) => ({ name, fee: tier.fee })),
).sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));

export const DEFAULT_DELIVERY_ZONES: DeliveryZone[] = SORTED_DELIVERY_NEIGHBORHOODS;

export function normalizeDeliveryZones(raw: unknown): DeliveryZone[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Map<string, DeliveryZone>();
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const rec = item as { name?: unknown; fee?: unknown };
    const name = typeof rec.name === 'string' ? rec.name.trim() : '';
    const feeNum = Number(rec.fee);
    if (!name || !Number.isFinite(feeNum) || feeNum < 0) continue;
    const fee = Math.round(feeNum * 100) / 100;
    seen.set(name.toLowerCase(), { name, fee });
  }
  return Array.from(seen.values()).sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
}

export function getDeliveryFeeForNeighborhood(
  neighborhood: string,
  zones?: DeliveryZone[],
): number | null {
  const normalized = neighborhood.trim().toLowerCase();
  if (!normalized || normalized === OTHER_NEIGHBORHOOD_VALUE.toLowerCase()) {
    return null;
  }
  const source = zones && zones.length > 0 ? zones : DEFAULT_DELIVERY_ZONES;
  const match = source.find((z) => z.name.trim().toLowerCase() === normalized);
  return match ? match.fee : null;
}
