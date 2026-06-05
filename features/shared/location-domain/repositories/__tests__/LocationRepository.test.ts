import { createLocation } from "@/features/shared/location-domain/models/Location";
import { LocationRepository } from "@/features/shared/location-domain/repositories/LocationRepository";

// Set up a mock local dataset representing a few real Philippine spots
const MOCK_REGISTRY = [
    createLocation({
        id: 'loc_caloocan_64',
        name: 'Barangay 64 Hall',
        street: 'G. Del Pilar St.',
        barangay: 64,
        district: 1,
        city: 'Caloocan City',
        region: 'NCR',
        latitude: 14.6488,
        longitude: 120.9742,
    }),
    createLocation({
        id: 'loc_antipolo_san_jose',
        name: 'San Jose Barangay Hall',
        street: 'Marigman St',
        barangay: 1,
        district: 1,
        city: 'Antipolo',
        region: 'CALABARZON',
        latitude: 14.5834,
        longitude: 121.1824,
    })
];

describe('LocationRepository - Access Layer Specifications', () => {
    let repository: LocationRepository;

    beforeEach(() => {
        // Initialize the repository with our seed data injection before every single test
        repository = new LocationRepository(MOCK_REGISTRY);
    });

    describe('Data Retrieval Operations', () => {
        it('should return the correct location details when queried with a valid, matching ID', async () => {
            const result = await repository.getById('loc_caloocan_64');
            
            expect(result).not.toBeNull();
            expect(result?.city).toBe('Caloocan City');
            expect(result?.barangay).toBe(64);
        });

        it('should return null cleanly if queried with an ID that does not exist in the registry', async () => {
            const result = await repository.getById('loc_non_existent');
            
            expect(result).toBeNull();
        });

        it('should retrieve the complete array list of all registered locations simultaneously', async () => {
            const allLocations = await repository.getAll();
            
            expect(allLocations).toHaveLength(2);
            expect(allLocations[1].region).toBe('CALABARZON');
        });
    });
});