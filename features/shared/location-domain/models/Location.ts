export interface Location {
    id: string;
    name: string;
    street: string;
    barangay: number;
    district: number;
    city: string;
    region: string;
    latitude: number;
    longitude: number;
}

export function createLocation(init: Partial<Location>): Location {
    const requiredKeys: Array<keyof Location> = [
        'id',
        'name',
        'region',
        'street',
        'barangay',
        'city',
    ]

    const sanitized = {} as any;

    const passedKeys = Object.keys(init) as Array<keyof Location>;

    for (const key of passedKeys) {
        const value = init[key];

        if (typeof value === 'string') {
            sanitized[key] = value.trim();
        } else {
            sanitized[key] = value;
        }
    }

    for (const key of requiredKeys) {
        if (sanitized[key as keyof Location] === undefined) {
            throw new Error(`Location must have a valid ${key}`);
        }   
    }

    if(sanitized.barangay !== undefined && sanitized.barangay < 0) {
        throw new Error('Barangay number must be a valid positive index');
    }

    if(sanitized.latitude !== undefined && (sanitized.latitude < -90 || sanitized.latitude > 90)) {
        throw new Error('Invalid GPS Coordinate boundaries');
    }

    if(sanitized.longitude !== undefined && (sanitized.longitude < -180 || sanitized.longitude > 180)) {
        throw new Error('Invalid GPS Coordinate boundaries');
    }

    return sanitized as Location;
}