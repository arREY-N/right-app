import { IRepository } from "@/features/shared/interfaces/Repository";
import { Location } from "@/features/shared/location-domain/models/Location";

/**
 * LocationRepository serves as the data access layer for Location entities, providing methods to retrieve location details by ID and to fetch all registered locations. It abstracts away the underlying data source, allowing for flexibility in how location data is stored and accessed (e.g., in-memory, database, API). The repository ensures that consumers can interact with location data through a consistent interface, regardless of the actual storage mechanism.
 * 
 */
export class LocationRepository implements IRepository<Location> {
    private dataSource: Location[];

    constructor(initialData: Location[] = []) {
        this.dataSource = initialData;
    }

    async getById(id: string): Promise<Location | null> {
        const found = this.dataSource.find(location => location.id === id);
        return found || null;
    }

    async getAll(): Promise<Location[]> {
        return this.dataSource;
    }
}