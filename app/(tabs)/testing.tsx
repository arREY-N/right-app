import { CreateReport } from "@/features/shared/report-domain/components/CreateReport";
import { ReportFormProvider } from "@/features/shared/report-domain/context/ReportFormContext";
import { useReportController } from "@/features/shared/report-domain/hooks/useReportController";

export default function Testing() {
    const controller = useReportController('user123'); // Replace 'user123' with actual user ID or context as needed
    return (
        <ReportFormProvider value={controller}>
            <CreateReport/>
        </ReportFormProvider>
    );
}