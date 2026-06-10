export const HORIZON_ICON_GLYPHS = {
  analytics: '\uF2AA',
  bike: '\uFC6A',
  building: '\uF13C',
  bypass: '\u{1011A}',
  'calendar-check': '\uF127',
  chat: '\uF3EE',
  'credit-card': '\uFE2D',
  dashboard: '\uF32C',
  eye: '\uF15E',
  'eye-off': '\uF349',
  lightning: '\u{10188}',
  'lock-key': '\uFF97',
  mail: '\uF3BB',
  person: '\uF01D',
  rocket: '\uF78C',
  run: '\uF69F',
  send: '\uF2F8',
  swim: '\uF4F1',
  trophy: '\uF554',
  users: '\uF2E8',
  'users-three': '\uF0D6',
  whatsapp: '\uF47A',
} as const;

export type HorizonIconName = keyof typeof HORIZON_ICON_GLYPHS;

export function resolveHorizonIconGlyph(name: HorizonIconName): string {
  return HORIZON_ICON_GLYPHS[name];
}

export function isHorizonIconName(name: string): name is HorizonIconName {
  return name in HORIZON_ICON_GLYPHS;
}
