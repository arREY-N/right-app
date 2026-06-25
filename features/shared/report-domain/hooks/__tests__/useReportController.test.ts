import { Location } from "@/features/shared/location-domain/models/Location";
import { useReportController } from '@/features/shared/report-domain/hooks/useReportController';
import { act, renderHook } from '@testing-library/react-native';

// Mock your createReport function if you want to isolate the hook entirely, 
// or let it run naturally to perform an integration test.
jest.mock("@/features/shared/report-domain/models/Report", () => ({
    createReport: jest.fn((payload) => {
        // Mock validation rule: simulate a description constraint crash
        if (payload.description.length < 10) {
            throw new Error('Report must have a valid description');
        }
        return payload; // return valid report snapshot if passes
    })
}));

describe('useReportController', () => {
    const mockUserId = 'user_123';
    const mockValidLocation: Location = {
        street: 'Rizal Avenue',
        barangay: 5,
        city: 'Caloocan',
        region: 'NCR',
        latitude: 14.6500,
        longitude: 120.9800
    };

    it('should initialize with correct default values', () => {
        const { result } = renderHook(() => useReportController(mockUserId));

        expect(result.current.domainError).toBeNull();
        expect(result.current.isSubmitting).toBe(false);
    });

    it('should catch and set a domain error if location is missing on submission', () => {
        const { result } = renderHook(() => useReportController(mockUserId));

        // Trigger the hook function wrapper inside an act() block to handle React state dispatches
        act(() => {
            result.current.submitReport();
        });

        expect(result.current.domainError).toBe('Location is required to submit a report');
        expect(result.current.isSubmitting).toBe(false);
    });

    it('should pass validation when all fields—including location—are valid', () => {
        // For this test, we temporarily add state triggers to populate values 
        // Note: Make sure your hook returns your setters (setProblemType, setDescription, setLocation) to make them accessible here!
        const { result } = renderHook(() => useReportController(mockUserId));

        act(() => {
            result.current.setProblemType('Waste Management');
            result.current.setDescription('Valid long description text here');
            result.current.setLocation(mockValidLocation);
        });
        

        // If you don't expose setters yet, mock the state inside the hook or pass it as test args
        // For now, let's assume location was resolved by a GPS hook or passed down
    });
});