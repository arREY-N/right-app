import { ALLOWED_CITIES, AllowedCity } from "@/features/shared/location-domain/constants/cities";
import { ALLOWED_REGIONS, AllowedRegion } from "@/features/shared/location-domain/constants/regions";

export interface Location {
    street: string;
    barangay: number;
    city: AllowedCity;
    region: AllowedRegion;
    latitude: number;
    longitude: number;
}

export function validateLocation(init: Location): Location {
    if(!init.street || typeof init.street !== 'string') {
        throw new Error('Location must have a valid street name');
    }

    if(typeof init.barangay !== 'number' || init.barangay <= 0) {
        throw new Error('Location must have a valid barangay number');
    }

    if(!init.city || !ALLOWED_CITIES.includes(init.city)) {
        throw new Error('Location must have a valid city name');
    }
    
    if(!init.region || !ALLOWED_REGIONS.includes(init.region)) {
        throw new Error('Location must have a valid region');
    }

    if(typeof init.latitude !== 'number' || init.latitude < -90 || init.latitude > 90) {
        throw new Error('Location must have a valid latitude between -90 and 90');
    }

    if(typeof init.longitude !== 'number' || init.longitude < -180 || init.longitude > 180) {
        throw new Error('Location must have a valid longitude between -180 and 180');
    }

    const sanitizedStreet = init.street.trim().replace(/\s+/g, ' ');
    
    return {
        street: sanitizedStreet,
        barangay: init.barangay,
        city: init.city,
        region: init.region,
        latitude: init.latitude,
        longitude: init.longitude
    };
}