import { logError } from "@/core/hooks/useError";
import { IDatabaseDriver } from "@/core/interfaces/IDatabaseDriver";
import { IRepository } from "@/core/interfaces/Repository";

export const reportRepo = (dbDriver: IDatabaseDriver): IRepository<Report> => {
    return {
        getAll: async () => {
            try {
                const reports = await dbDriver.getAll<Report>('reports');                
                return reports;
            } catch (error) {
                logError(`Error fetching all reports: ${error}`, "reportRepo.getAll");
                throw error;
            }
        },

        getById: async (id: string) => {
            try {
                const report = await dbDriver.getById<Report>('reports', id);
                return report;
            } catch (error) {
                logError(`Error fetching report with ID "${id}": ${error}`, "reportRepo.getById");
                throw error;
            }
        },
        
        write: async (entity: Report) => {
            try {
                const createdReport = await dbDriver.create<Report>('reports', entity);
                return createdReport;
            } catch (error) {
                logError(`Error creating report: ${error}`, "reportRepo.write");
                throw error;
            }
        },
        delete: async (id: string) => {
            try {
                await dbDriver.delete('reports', id);
            } catch (error) {
                logError(`Error deleting report with ID "${id}": ${error}`, "reportRepo.delete");
                throw error;
            }
        }
    }
}