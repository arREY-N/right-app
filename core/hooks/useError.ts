export const logError = (error: string, location: string, additionalInfo?: any) => {
    console.error(`Error at ${location}: ${error}`, additionalInfo || '');
}