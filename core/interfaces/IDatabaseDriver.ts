export interface IDatabaseDriver {
    getAll: <T>(collectionName: string) => Promise<T[]>;
    getById: <T>(collectionName: string, id: string) => Promise<T | null>;
    create: <T>(collectionName: string, entity: T) => Promise<T>;
    delete: (collectionName: string, id: string) => Promise<void>;
}