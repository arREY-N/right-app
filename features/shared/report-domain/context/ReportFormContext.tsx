import { ReportFormContract } from '@/features/shared/report-domain/hooks/useReportController';
import React, { createContext, useContext } from 'react';


const ReportFormContext = createContext<ReportFormContract | null>(null);

export const ReportFormProvider = ({ 
    children, 
    value 
}: { 
    children: React.ReactNode; 
    value: ReportFormContract; // Accepts your hook's return object directly
}) => {
    return (
        <ReportFormContext.Provider value={value}>
            {children}
        </ReportFormContext.Provider>
    );
};

export const useReportFormContext = () => {
    const context = useContext(ReportFormContext);
    if (!context) {
        throw new Error('useReportFormContext must be used within a ReportFormProvider');
    }
    return context;
};