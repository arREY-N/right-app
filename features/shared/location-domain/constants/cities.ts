export const ALLOWED_CITIES = [
    'Caloocan',
    'Malabon',
    'Navotas',
    'Valenzuela',
] as const;

export type AllowedCity = typeof ALLOWED_CITIES[number];