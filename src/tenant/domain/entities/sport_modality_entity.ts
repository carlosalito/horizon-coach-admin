import { BaseEntity } from '@horizon/core/domain/base_entity';

export enum SportModalitySlug {
  running = 'running',
  triathlon = 'triathlon',
  swimming = 'swimming',
  cycling = 'cycling',
}

export class SportModalityEntity extends BaseEntity {
  slug: SportModalitySlug;
  icon: string;

  constructor(data: { slug: SportModalitySlug; icon: string }) {
    super();
    this.slug = data.slug;
    this.icon = data.icon;
  }

  static fromJson(json: Record<string, unknown>): SportModalityEntity {
    const rawSlug = (json['slug'] as string | undefined) ?? (json['id'] as string | undefined) ?? '';

    return new SportModalityEntity({
      slug: rawSlug as SportModalitySlug,
      icon: (json['icon'] as string | undefined) ?? 'sports',
    });
  }

  static availableModalities(): SportModalityEntity[] {
    return [
      new SportModalityEntity({ slug: SportModalitySlug.running, icon: 'directions_run' }),
      new SportModalityEntity({ slug: SportModalitySlug.triathlon, icon: 'emoji_events' }),
      new SportModalityEntity({ slug: SportModalitySlug.swimming, icon: 'pool' }),
      new SportModalityEntity({ slug: SportModalitySlug.cycling, icon: 'directions_bike' }),
    ];
  }
}
