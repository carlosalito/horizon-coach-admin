import { BaseEntity } from '@horizon/core/domain/base_entity';

export class AddressEntity extends BaseEntity {
  id: string | null = null;
  country: string | null = null;
  countryAbbr: string | null = null;
  zipcode: string | null = null;
  street: string | null = null;
  number: string | null = null;
  complement: string | null = null;
  neighborhood: string | null = null;
  city: string | null = null;
  stateName: string | null = null;
  stateAbbr: string | null = null;
  latitude: number | null = null;
  longitude: number | null = null;
  createdAt: Date | null = null;
  updatedAt: Date | null = null;
  formattedAddress: string | null = null;

  constructor(data?: Partial<AddressEntity>) {
    super();
    Object.assign(this, data);
  }

  static fromJson(json: Record<string, unknown>): AddressEntity {
    return new AddressEntity({
      id: (json['id'] as string | undefined) ?? null,
      country: (json['country'] as string | undefined) ?? null,
      countryAbbr: (json['countryAbbr'] as string | undefined) ?? null,
      zipcode: (json['zipcode'] as string | undefined) ?? null,
      street: (json['street'] as string | undefined) ?? null,
      number: (json['number'] as string | undefined) ?? null,
      complement: (json['complement'] as string | undefined) ?? null,
      neighborhood: (json['neighborhood'] as string | undefined) ?? null,
      city: (json['city'] as string | undefined) ?? null,
      stateName: (json['stateName'] as string | undefined) ?? null,
      stateAbbr: (json['stateAbbr'] as string | undefined) ?? null,
      latitude: (json['latitude'] as number | undefined) ?? null,
      longitude: (json['longitude'] as number | undefined) ?? null,
      createdAt: parseOptionalDate(json['createdAt']),
      updatedAt: parseOptionalDate(json['updatedAt']),
      formattedAddress: (json['formattedAddress'] as string | undefined) ?? null,
    });
  }
}

function parseOptionalDate(value: unknown): Date | null {
  if (!value) {
    return null;
  }

  if (value instanceof Date) {
    return value;
  }

  if (typeof value === 'string') {
    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime()) ? null : parsed;
  }

  return null;
}
