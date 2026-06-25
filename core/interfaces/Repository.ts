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
     * Retrieves all entities of type T.
     * @return A Promise that resolves to an array of all entities of type T.
     */
    getAll(): Promise<T[]>;
    
    /**
     * Retrieves an entity of type T by its unique identifier.
     * @param id The unique identifier of the entity to retrieve.
     * @return A Promise that resolves to an entity of type T if found, or null if no matching entity exists.
     */
    getById(id: string): Promise<T | null>;

    /**
     * Writes or updates an entity of type T in the repository.
     * This method is intended for creating new entities or updating existing ones.
     * The implementation should handle the logic for determining whether to insert a new entity or update an existing one based on the entity's unique identifier.
     * @param entity 
     */
    write(entity: T): Promise<T>;

    /**
     * Deletes an entity of type T from the repository by its unique identifier.
     * This method is intended for removing entities from the repository.
     * The implementation should handle the logic for locating and deleting the entity based on its unique identifier.
     * @param id The unique identifier of the entity to delete.
     */
    delete(id: string): Promise<void>;
}