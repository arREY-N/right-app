import { ALLOWED_CITIES } from "@/features/shared/location-domain/constants/cities";
import { ALLOWED_REGIONS } from "@/features/shared/location-domain/constants/regions";
import { useLocationController } from "@/features/shared/location-domain/hooks/useLocationController";
import { createReport } from "@/features/shared/report-domain/models/Report";
import { useState } from "react";

export interface ReportFormContract {
    /**
     * Indicates whether the report submission process is currently ongoing. Useful for disabling form inputs and showing loading indicators in the UI.
     */
    isSubmitting: boolean;

    /**
     * Indicates whether the location is currently being fetched. Useful for showing loading indicators in the UI.
     */
    isLocationLoading: boolean;

    /**
     * Error message related to report creation failures. Null if no error exists.
     */
    domainError: string | null;
    
    /**
     * The current location data, which includes street, latitude, longitude, barangay, city, and region. This is essential for associating the report with a specific location. The location data is managed by the useLocationController hook, which provides both the location state and a function to update it.
     */
    location: ReturnType<typeof useLocationController>['location'];

    /**
     * Function to update the location data. This function is provided by the useLocationController hook and allows the report form to set or update the location information as needed. This is crucial for ensuring that the report is accurately associated with the correct location when submitted.
     */
    setLocation: ReturnType<typeof useLocationController>['setLocation'];
    
    /**
     * The type of problem being reported, which is a string value. This field is essential for categorizing the report and can be used to filter or sort reports based on the type of issue being reported. The setProblemType function allows the form to update this value as the user selects different problem types from the UI.
     */
    problemType: string;

    /**
     * Function to update the problem type. This function allows the form to set or update the problem type as the user selects different options from the UI.
     * @param value - The new problem type selected by the user, which is a string value. This value will be used to categorize the report and can influence how the report is processed or displayed in the application.
     * @returns void
     */
    setProblemType: (value: string) => void;
    
    /**
     * A detailed description of the problem being reported. This field allows users to provide more context and information about the issue they are facing, which can be crucial for understanding the nature of the problem and for taking appropriate action. The setDescription function allows the form to update this value as the user types in their description in the UI.
     */
    description: string;

    /**
     * Function to update the description of the problem. This function allows the form to set or update the description as the user types in their input in the UI. The description provides essential context for understanding the issue being reported and can help in determining the appropriate response or action to take.
     * @param value - The new description of the problem provided by the user, which is a string value. This value will be used to give more context about the issue being reported and can influence how the report is processed or displayed in the application. 
     * @returns void 
     */
    setDescription: (value: string) => void;
    
    /**
     * An array of URLs pointing to images that serve as proof for the reported problem. This field allows users to provide visual evidence of the issue they are reporting, which can be crucial for validating the report and for taking appropriate action. The addImageUrl and removeImageUrl functions allow the form to manage this array of image URLs as the user adds or removes images in the UI.
     */
    proofImageURL: string[];
    
    /**
     * Function to add an image URL to the proof images array.
     * @param url - The URL of the image to add.
     * @returns void
     */
    addImageUrl: () => void;
    
    /**
     * Function to remove an image URL from the proof images array.
     * @param url - The URL of the image to remove.
     * @returns void
     */
    removeImageUrl: (url: string) => void;

    /**
     * Function to submit the report. This function will handle the process of validating the report data, creating the report object, and managing any errors that may occur during this process. It will also set the isSubmitting state to true while the submission is in progress and reset it once the process is complete. The submitReport function is essential for finalizing the report creation and ensuring that all necessary data is properly handled and validated before being submitted.
     * @returns 
     */
    submitReport: () => void;
}

export const useReportController = (userId: string): ReportFormContract => {
    const [domainError, setDomainError] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [problemType, setProblemType] = useState<string>('');
    const [description, setDescription] = useState<string>('');
    const [proofImageURL, setProofImageURL] = useState<string[]>([]);

    const { 
        location,
        isLocationLoading,
        setLocation,
    } = useLocationController();

    const addImageUrl = () => {
        const url = 'fetchedUrl';
        setProofImageURL(prev => [...prev, url]);
    }

    const removeImageUrl = (url: string) => {
        setProofImageURL(prev => prev.filter(item => item !== url));
    }

    const submitReport = () => {
        setDomainError(null);
        setIsSubmitting(true);

        try {
            const rawPayload = {
                id: 'report_' + Date.now(),
                authorId: userId,
                problemType,
                description,
                proofImageURL,
                location: {
                    street: 'sample street',
                    latitude: 14.9898,
                    longitude: -90.5833,
                    barangay: 1,
                    city: ALLOWED_CITIES[0],
                    region: ALLOWED_REGIONS[0],
                }
            }
            
            const validReport = createReport(rawPayload);
        } catch (error) {
            setDomainError((error as Error).message);
        } finally {
            setIsSubmitting(false);
        }
    }

    return { 
        domainError, 
        isSubmitting,
        isLocationLoading,
        location, 
        submitReport,
        setProblemType: (value: string) => setProblemType(value),
        setDescription: (value: string) => setDescription(value),
        setLocation,
        addImageUrl,
        removeImageUrl,
    } as ReportFormContract;
}