import { ALLOWED_CITIES } from "@/features/shared/location-domain/constants/cities";
import { ALLOWED_REGIONS } from "@/features/shared/location-domain/constants/regions";
import { Location, validateLocation } from "@/features/shared/location-domain/models/Location";

describe('Location Value Object - Validation Specification Suite', () => {
    
    // Fallback helper to grab the first valid option from your active constant registries
    const validCity = ALLOWED_CITIES[0];
    const validRegion = ALLOWED_REGIONS[0];

    const getValidLocationPayload = (): Location => ({
        street: 'G. Del Pilar St.',
        barangay: 64,
        city: validCity,
        region: validRegion,
        latitude: 14.6488,
        longitude: 120.9742,
    });

    // --- FEATURE 1: THE HAPPY PATH ---
    describe('Happy Path Validation', () => {
        it('should successfully pass validation and return a clean location value object when given a correct payload', () => {
            const validPayload = getValidLocationPayload();
            const result = validateLocation(validPayload);

            // Assert exact integrity mapping matching your new NoSQL sub-object interface
            expect(result.street).toBe(validPayload.street);
            expect(result.barangay).toBe(validPayload.barangay);
            expect(result.city).toBe(validPayload.city);
            expect(result.region).toBe(validPayload.region);
            expect(result.latitude).toBe(validPayload.latitude);
            expect(result.longitude).toBe(validPayload.longitude);
        });
    });

    // --- FEATURE 2: SAD PATHS (MISSING & MALFORMED FIELDS) ---
    describe('Sad Paths - Field Assertions & Typings', () => {
        
        it('should crash if the street property is missing, empty, or not a string', () => {
            const badPayload = { ...getValidLocationPayload(), street: '' };
            expect(() => validateLocation(badPayload)).toThrow('Location must have a valid street name');

            const missingPayload = getValidLocationPayload();
            delete (missingPayload as any).street;
            expect(() => validateLocation(missingPayload)).toThrow('Location must have a valid street name');
        });

        it('should crash if the barangay identifier is missing, a non-number, or less than or equal to 0', () => {
            const zeroBrgy = { ...getValidLocationPayload(), barangay: 0 };
            expect(() => validateLocation(zeroBrgy)).toThrow('Location must have a valid barangay number');

            const negativeBrgy = { ...getValidLocationPayload(), barangay: -5 };
            expect(() => validateLocation(negativeBrgy)).toThrow('Location must have a valid barangay number');

            const stringBrgy = { ...getValidLocationPayload(), barangay: '64' } as any;
            expect(() => validateLocation(stringBrgy)).toThrow('Location must have a valid barangay number');
        });

        it('should crash if the city name is not registered in the ALLOWED_CITIES constants array', () => {
            const badCityPayload = { ...getValidLocationPayload(), city: 'Gotham City' as any };
            expect(() => validateLocation(badCityPayload)).toThrow('Location must have a valid city name');
        });

        it('should crash if the region is missing or not registered in the ALLOWED_REGIONS constants array', () => {
            const badRegionPayload = { ...getValidLocationPayload(), region: 'INVALID_REGION' as any };
            expect(() => validateLocation(badRegionPayload)).toThrow('Location must have a valid region');
        });
    });

    // --- FEATURE 3: EDGE CASES (GEOSPATIAL BOUNDARIES & SANITIZATION) ---
    describe('Edge Cases - Mathematical Coordinates & Sanitization', () => {
        
        it('should crash if the latitude coordinate breaches absolute physical boundaries (-90 to 90)', () => {
            const highLat = { ...getValidLocationPayload(), latitude: 90.1 };
            expect(() => validateLocation(highLat)).toThrow('Location must have a valid latitude between -90 and 90');

            const lowLat = { ...getValidLocationPayload(), latitude: -91 };
            expect(() => validateLocation(lowLat)).toThrow('Location must have a valid latitude between -90 and 90');
            
            const stringLat = { ...getValidLocationPayload(), latitude: '14.64' } as any;
            expect(() => validateLocation(stringLat)).toThrow('Location must have a valid latitude between -90 and 90');
        });

        it('should crash if the longitude coordinate breaches absolute physical boundaries (-180 to 180)', () => {
            const highLng = { ...getValidLocationPayload(), longitude: 180.1 };
            expect(() => validateLocation(highLng)).toThrow('Location must have a valid longitude between -180 and 180');

            const lowLng = { ...getValidLocationPayload(), longitude: -181 };
            expect(() => validateLocation(lowLng)).toThrow('Location must have a valid longitude between -180 and 180');
        });

        it('should automatically strip leading, trailing, and redundant consecutive internal spaces from the street field', () => {
            const messyStreetPayload = {
                ...getValidLocationPayload(),
                street: '   G.   Del    Pilar   St.   '
            };

            const result = validateLocation(messyStreetPayload);
            
            // Verifies your regex replace(/\s+/g, ' ') correctly compresses double spacing blocks
            expect(result.street).toBe('G. Del Pilar St.');
        });
    });
});