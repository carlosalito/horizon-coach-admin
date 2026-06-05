import { BaseEntity } from '@horizon/core/domain/base_entity';

export class TenantEntity extends BaseEntity {
  id?: string | null;
  companyName = '';
  adminName = '';
  whatsapp = '';
  email = '';
  password = '';

  constructor(data?: Partial<TenantEntity>) {
    super();
    Object.assign(this, data);
  }

  static fromJson(json: Record<string, unknown>): TenantEntity {
    return new TenantEntity({
      id: (json['id'] as string | undefined) ?? null,
      companyName: (json['company_name'] as string | undefined) ?? (json['companyName'] as string | undefined) ?? '',
      adminName: (json['admin_name'] as string | undefined) ?? (json['adminName'] as string | undefined) ?? '',
      whatsapp: (json['whatsapp'] as string | undefined) ?? '',
      email: (json['email'] as string | undefined) ?? '',
    });
  }

  getWhatsappDigits(): string {
    return this.whatsapp.replace(/\D/g, '');
  }

  isValidForCreation(): boolean {
    return (
      this.companyName.trim().length > 0 &&
      this.adminName.trim().length > 0 &&
      this.getWhatsappDigits().length >= 10 &&
      this.getWhatsappDigits().length <= 11 &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email) &&
      this.password.length >= 8
    );
  }
}
