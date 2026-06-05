import { createLocation } from "@/features/shared/location-domain/models/Location";

describe('Location Model - TDD Specification Suite', () => {
    
    // --- FEATURE 1: THE HAPPY PATH ---
    describe('Happy Path Initialization', () => {
        it('should successfully create a valid Location object when given a complete, accurate Philippine address payload', () => {
            const validPayload = {
                id: 'loc_caloocan_64',
                name: 'Barangay 64 Hall',
                street: 'G. Del Pilar St.',
                barangay: 64,
                district: 1,
                city: 'Caloocan City',
                region: 'NCR',
                latitude: 14.6488,
                longitude: 120.9742,
            };

            const result = createLocation(validPayload);

            // Assert that everything mapped identically
            expect(result.id).toBe(validPayload.id);
            expect(result.city).toBe('Caloocan City');
            expect(result.barangay).toBe(64);
        });
    });

    // --- FEATURE 2: SAD PATHS (MISSING FIELDS) ---
    describe('Sad Paths - Missing Required Properties', () => {
        // We will pass partial objects to see if your iterator loop catches them one by one!
        
        it('should crash if the unique identifier "id" is completely missing', () => {
            expect(() => createLocation({
                name: 'Missing ID Location',
                street: 'Avenue St.',
                barangay: 12,
                district: 2,
                city: 'Malabon',
                region: 'NCR',
                latitude: 14.65,
                longitude: 120.95
            })).toThrow('Location must have a valid id');
        });

        it('should crash if the descriptive "name" is missing or empty', () => {
            expect(() => createLocation({
                id: 'loc_missing_name',
                street: 'Avenue St.',
                barangay: 12,
                district: 2,
                city: 'Malabon',
                region: 'NCR',
                latitude: 14.65,
                longitude: 120.95
            })).toThrow('Location must have a valid name');
        });

        it('should crash if the geographic "region" descriptor is missing', () => {
            expect(() => createLocation({
                id: 'loc_missing_region',
                name: 'No Region Complex',
                street: 'Avenue St.',
                barangay: 12,
                district: 2,
                city: 'Malabon',
                latitude: 14.65,
                longitude: 120.95
            })).toThrow('Location must have a valid region');
        });
    });

    // --- FEATURE 3: EDGE CASES (DATA INTEGRITY & VALIDATION) ---
    describe('Edge Cases - Bounds and Formats', () => {
        
        it('should crash if the barangay identifier is a negative number', () => {
            expect(() => createLocation({
                id: 'loc_neg_brgy',
                name: 'Invalid Barangay Spot',
                street: 'Rizal Ave',
                barangay: -5, // Negative barangays don't exist!
                district: 1,
                city: 'Caloocan City',
                region: 'NCR',
                latitude: 14.64,
                longitude: 120.97
            })).toThrow('Barangay number must be a valid positive index');
        });

        it('should crash if the GPS coordinates are mathematically impossible', () => {
            expect(() => createLocation({
                id: 'loc_bad_gps',
                name: 'Broken Coordinates Unit',
                street: 'Mabini St',
                barangay: 20,
                district: 1,
                city: 'Caloocan City',
                region: 'NCR',
                latitude: 95.0,    // Latitude bounds are strictly -90 to 90
                longitude: 200.0,  // Longitude bounds are strictly -180 to 180
            })).toThrow('Invalid GPS Coordinate boundaries');
        });

        it('should automatically trim leading and trailing spaces from text inputs like names and cities', () => {
            const messyPayload = {
                id: 'loc_messy_spaces',
                name: '   Spaced Out Center   ',
                street: 'G. Del Pilar St.',
                barangay: 64,
                district: 1,
                city: '  Caloocan City  ',
                region: 'NCR',
                latitude: 14.6488,
                longitude: 120.9742,
            };

            const result = createLocation(messyPayload);
            
            // It shouldn't crash, it should automatically clean/sanitize the text values!
            expect(result.name).toBe('Spaced Out Center');
            expect(result.city).toBe('Caloocan City');
        });
    });
});