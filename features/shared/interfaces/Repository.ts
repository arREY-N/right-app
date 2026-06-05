/**
 * IRepository<T> - A generic repository interface for managing entities of type T.
 * This interface defines the contract for basic data access operations, including:
 * - getById: Retrieve a single entity by its unique identifier.
 * - getAll: Retrieve a list of all entities of type T.
 * 
 * The methods return Promises to accommodate asynchronous data retrieval, which is common in real-world applications (e.g., fetching from a database or an API).
 */
export interface IRepository<T> {
    
    /**
     * Retrieves an entity of type T by its unique identifier.
     * @param id The unique identifier of the entity to retrieve.
     * @return A Promise that resolves to an entity of type T if found, or null if no matching entity exists.
     */
    getById(id: string): Promise<T | null>;

    /**
     * Retrieves all entities of type T.
     * @return A Promise that resolves to an array of all entities of type T.
     */
    getAll(): Promise<T[]>;
}