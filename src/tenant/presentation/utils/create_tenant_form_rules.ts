export const createTenantFormRules = {
  required: (value: string | null | undefined) => !!value?.trim() || 'Required field',
  email: (value: string) => {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(value) || 'Invalid email';
  },
  password: (value: string) => value.length >= 8 || 'Minimum 8 characters',
  whatsapp: (value: string) => {
    const digits = value.replace(/\D/g, '');
    return (digits.length >= 10 && digits.length <= 11) || 'Invalid WhatsApp number';
  },
};
