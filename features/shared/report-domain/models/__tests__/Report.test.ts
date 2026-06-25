import { ALLOWED_CITIES } from "@/features/shared/location-domain/constants/cities";
import { ALLOWED_REGIONS } from "@/features/shared/location-domain/constants/regions";
import {
    closeReportByAuthor,
    createReport,
    flagReportAsResolved,
    Report,
    vouchForReport
} from "@/features/shared/report-domain/models/Report";

describe('Right App - Report Domain Unit Tests (Crowdsourced Lifecycle Updates)', () => {
    
    const validCity = ALLOWED_CITIES[0];
    const validRegion = ALLOWED_REGIONS[0];
    const imageUrl = ['https://via.placeholder.com/600x400.png?text=Right+App+Proof'];
    
    const getValidPayload = () => ({
        id: 'rep-test-001',
        authorId: 'user-author-998',
        problemType: 'Infrastructure Damage',
        description: 'Deep crater-like pothole in the middle of the secondary lane causing vehicle deceleration.',
        proofImageURL: imageUrl,
        location: {
            street: 'Rizal Street',
            barangay: 12,
            city: validCity,
            region: validRegion,
            latitude: 14.6500,
            longitude: 120.9800
        }
    });

    describe('TC-1: Structural Object Instantiation', () => {
        it('should successfully create a valid frozen report entity with correct initial defaults', () => {
            const payload = getValidPayload();
            const report = createReport(payload);

            expect(report.id).toBe(payload.id);
            expect(report.authorId).toBe(payload.authorId);
            expect(report.status).toBe('ACTIVE');
            expect(report.vouchCount).toBe(0);
            expect(report.vouchedUserIds).toEqual([]);
            expect(report.resolutionFlags).toBe(0);
            expect(report.resolutionFlaggedUserIds).toEqual([]); // Initialized clean
        });
    });

    describe('Business Rule Extensions: Community Interaction Logic', () => {
        let activeReport: Report;
        const authorId = 'user-author-998';
        const voterId1 = 'verified-witness-101';
        const voterId2 = 'verified-witness-102';
        const unvouchedUserId = 'random-passerby-555';

        beforeEach(() => {
            activeReport = createReport(getValidPayload());
        });

        // --- RULE 1 TESTS: VOUCHING RULES ---
        describe('Vouching Verification Boundaries', () => {
            it('should allow unique third-party users to vouch if they observed the same issue', () => {
                const updatedReport = vouchForReport(activeReport, voterId1);
                
                expect(updatedReport.vouchCount).toBe(1);
                expect(updatedReport.vouchedUserIds).toContain(voterId1);
            });

            it('should block authors from vouching for their own community reports', () => {
                expect(() => vouchForReport(activeReport, authorId)).toThrow(
                    'Authors cannot vouch for their own community reports.'
                );
            });
        });

        // --- RULE 2 TESTS: RESOLUTION FLAGGING RULES ---
        describe('Resolution Flagging Interventions', () => {
            it('should allow a user to flag an issue as resolved if they previously vouched for it', () => {
                // Step 1: User vouches for the report
                const vouchedReport = vouchForReport(activeReport, voterId1);
                
                // Step 2: Same user flags it as resolved
                const flaggedReport = flagReportAsResolved(vouchedReport, voterId1);

                expect(flaggedReport.resolutionFlags).toBe(1);
                expect(flaggedReport.resolutionFlaggedUserIds).toContain(voterId1);
                expect(flaggedReport.status).toBe('ACTIVE'); // Stays active until author closes it
            });

            it('should strictly crash if a third-party tries to flag the issue without vouching first', () => {
                expect(() => flagReportAsResolved(activeReport, unvouchedUserId)).toThrow();
            });

            it('should block a verified user from flagging the same resolution metric multiple times', () => {
                const vouchedReport = vouchForReport(activeReport, voterId1);
                const firstFlag = flagReportAsResolved(vouchedReport, voterId1);

                expect(() => flagReportAsResolved(firstFlag, voterId1)).toThrow();
            });
        });

        // --- CLOSURE CONTROL RULES ---
        describe('Author Finalization Constraints', () => {
            it('should permit the original author to officially close the ticket to COMPLETED status', () => {
                const closedReport = closeReportByAuthor(activeReport, authorId);

                expect(closedReport.status).toBe('COMPLETED');
                expect(closedReport.closedAt).toBeInstanceOf(Date);
            });

            it('should prevent vouched witnesses or third parties from hard-closing a ticket directly', () => {
                const vouchedReport = vouchForReport(activeReport, voterId1);
                
                expect(() => closeReportByAuthor(vouchedReport, voterId1)).toThrow();
            });
        });
    });
});