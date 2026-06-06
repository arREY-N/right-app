export const ALLOWED_REGIONS = [
    'NCR',
] as const;

export type AllowedRegion = typeof ALLOWED_REGIONS[number];