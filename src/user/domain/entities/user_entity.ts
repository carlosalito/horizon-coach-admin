import { BaseEntity } from '@horizon/core/domain/base_entity';
import { AddressEntity } from '@horizon/user/domain/entities/address_entity';

export enum UserRole {
  client = 'client',
  tenantAdmin = 'tenantAdmin',
  tenantUser = 'tenantUser',
  superAdmin = 'superAdmin',
}

/** BCP 47 (RFC 5646) language tags */
export enum UserLanguage {
  pt_BR = 'pt-BR',
  en_EN = 'en-EN',
  es_ES = 'es-ES',
}

export class UserEntity extends BaseEntity {
  id: string | null = null;
  email: string | null = null;
  name: string | null = null;
  phone: string | null = null;
  document: string | null = null;
  createdAt: Date | null = null;
  updatedAt: Date | null = null;
  tfaCode: string | null = null;
  tfaExpireIn: Date | null = null;
  firebaseId: string | null = null;
  imageProfile: string | null = null;
  addressId: string | null = null;
  address: AddressEntity | null = null;
  tenantId: string | null = null;
  locale: UserLanguage = UserLanguage.pt_BR;
  roles: UserRole[] = [];
  isMainAdmin = false;

  constructor(data?: Partial<UserEntity>) {
    super();
    Object.assign(this, data);
    this.locale ??= UserLanguage.pt_BR;
    this.isMainAdmin ??= false;
    this.roles ??= [];
  }

  static fromJson(json: Record<string, unknown>): UserEntity {
    return new UserEntity({
      id: (json['id'] as string | undefined) ?? null,
      email: (json['email'] as string | undefined) ?? null,
      name: (json['name'] as string | undefined) ?? null,
      phone: (json['phone'] as string | undefined) ?? null,
      document: (json['document'] as string | undefined) ?? null,
      createdAt: parseOptionalDate(json['createdAt']),
      updatedAt: parseOptionalDate(json['updatedAt']),
      tfaCode: (json['tfaCode'] as string | undefined) ?? null,
      tfaExpireIn: parseOptionalDate(json['tfaExpireIn']),
      firebaseId: (json['firebaseId'] as string | undefined) ?? null,
      imageProfile: (json['imageProfile'] as string | undefined) ?? null,
      addressId: (json['addressId'] as string | undefined) ?? null,
      address: json['address']
        ? AddressEntity.fromJson(json['address'] as Record<string, unknown>)
        : null,
      tenantId: (json['tenantId'] as string | undefined) ?? null,
      locale: parseUserLanguage(json['locale']),
      roles: parseUserRoles(json['roles']),
      isMainAdmin: (json['isMainAdmin'] as boolean | undefined) ?? false,
    });
  }

  hasRole(role: UserRole): boolean {
    return this.roles.includes(role);
  }

  isClient(): boolean {
    return this.hasRole(UserRole.client);
  }

  /** Client with Firebase account linked — used as active state until backend exposes status. */
  isActiveClient(): boolean {
    return Boolean(this.firebaseId?.trim());
  }

  getDisplayName(): string {
    return this.name?.trim() ?? '';
  }

  getHubLabel(): string {
    return this.address?.neighborhood?.trim() || this.address?.city?.trim() || '';
  }

  getInitials(): string {
    const parts = this.getDisplayName().split(/\s+/).filter(Boolean);

    if (parts.length === 0) {
      return '?';
    }

    if (parts.length === 1) {
      return parts[0]!.slice(0, 2).toUpperCase();
    }

    return `${parts[0]![0] ?? ''}${parts[parts.length - 1]![0] ?? ''}`.toUpperCase();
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

function parseUserLanguage(value: unknown): UserLanguage {
  if (typeof value === 'string' && Object.values(UserLanguage).includes(value as UserLanguage)) {
    return value as UserLanguage;
  }

  return UserLanguage.pt_BR;
}

function parseUserRoles(value: unknown): UserRole[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .map((role) => String(role))
    .filter((role): role is UserRole => Object.values(UserRole).includes(role as UserRole));
}
