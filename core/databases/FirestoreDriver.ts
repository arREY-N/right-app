import { logError } from "@/core/hooks/useError";
import { IDatabaseDriver } from "@/core/interfaces/IDatabaseDriver";
import { collection, deleteDoc, doc, DocumentData, getDoc, getDocs, setDoc } from "firebase/firestore";

export const createFirestoreDriver = (firestoreInstance: any): IDatabaseDriver => ({
    getAll: async (collectionName: string) => {
        try {
            const snap = await getDocs(collection(firestoreInstance, collectionName));
    
            return snap.docs.map((doc: any) => ({ id: doc.id, ...doc.data() }));
        } catch (error) {
            logError(`Error fetching documents from collection "${collectionName}": ${error}`, "FirestoreDriver.getAll");
            throw error;
        }
    },

    getById: async <T>(collectionName: string, id: string) => {
        try {
            const snap = await getDoc(doc(firestoreInstance, collectionName, id));
            
            return snap.exists() 
                ? { id: snap.id, ...snap.data() } as T 
                : null;
        } catch (error) {
            logError(`Error fetching document with ID "${id}" from collection "${collectionName}": ${error}`, "FirestoreDriver.getById");
            throw error;
        }
    },
    
    create: async <T>(collectionName: string, entity: T): Promise<T> => {
        try {
            const entityWithId = entity as any;
            const hasId = entityWithId && typeof entityWithId.id === "string" && entityWithId.id.trim() !== "";
    
            const colRef = collection(firestoreInstance, collectionName);
            const docRef = hasId 
                ? doc(firestoreInstance, collectionName, entityWithId.id) 
                : doc(colRef);                                            
                
            await setDoc(docRef, entity as DocumentData, { merge: true });
    
            return {
                ...entity,
                id: docRef.id
            };
        } catch (error) {
            logError(`Error creating document in collection "${collectionName}": ${error}`, "FirestoreDriver.create");
            throw error;
        }
    },
    
    delete: async (collectionName: string, id: string) => {
        try {
            await deleteDoc(doc(firestoreInstance, collectionName, id));
        } catch (error) {
            logError(`Error deleting document with ID "${id}" from collection "${collectionName}": ${error}`, "FirestoreDriver.delete");
            throw error;
        }
    }
})