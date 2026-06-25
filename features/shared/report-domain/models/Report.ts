import { Location, validateLocation } from "@/features/shared/location-domain/models/Location";

export interface Report {
    id: string;
    authorId: string;
    problemType: 'Infrastructure Damage' | 'Waste Management' | 'Public Road Obstruction' | string ;
    description: string;
    proofImageURL: string[];
    location: Location;
    status?: 'ACTIVE' | 'COMPLETED';
    vouchCount?: number;
    vouchedUserIds?: string[];
    resolutionFlags?: number;
    resolutionFlaggedUserIds?: string[];
    createdAt?: Date;
    closedAt?: Date | null;
    comments?: Array<String>[];
}

export function createReport(
    init: 
    Pick<Report, 'id' | 'authorId' | 'problemType' | 'description' | 'proofImageURL' | 'location'> & 
    Partial<Omit<Report, 'id' | 'authorId' | 'problemType' | 'description' | 'proofImageURL' | 'location'>>
): Report {

    if(!init.id || typeof init.id !== 'string') {
        throw new Error('Report must have a valid string ID');
    }

    if(!init.authorId || typeof init.authorId !== 'string') {
        throw new Error('Missing Creator Identity Token');
    }

    if(!init.problemType || typeof init.problemType !== 'string') {
        throw new Error('Report must have a valid problem type');
    }

    if(!init.description || typeof init.description !== 'string' || init.description.trim().length < 10) {
        throw new Error('Report must have a valid description');
    }
    
    if(!init.proofImageURL || !Array.isArray(init.proofImageURL) || init.proofImageURL.length === 0 || init.proofImageURL.some(url => typeof url !== 'string')) {
        throw new Error('Report must have a valid array of proof image URLs');
    }

    if(!init.location || typeof init.location !== 'object') {
        throw new Error('Report must have a valid location object');
    }


    const sanitizedDescription = init.description.trim().replace(/\s+/g, ' ');
    const sanitizedProblemtType = init.problemType.trim().replace(/\s+/g, ' ');
    const validatedLocation = validateLocation(init.location);

    return {
        id: init.id,
        authorId: init.authorId,
        proofImageURL: init.proofImageURL,
        problemType: sanitizedProblemtType,
        location: validatedLocation,
        description: sanitizedDescription,
        status: init.status ?? 'ACTIVE',
        vouchCount: init.vouchCount ?? 0,
        vouchedUserIds: init.vouchedUserIds ?? [],
        resolutionFlags: init.resolutionFlags ?? 0,
        resolutionFlaggedUserIds: init.resolutionFlaggedUserIds ?? [],
        createdAt: init.createdAt ?? new Date(),
        closedAt: init.closedAt ?? null,
    };
}

export function vouchForReport(report: Report, userId: string): Report {
    if(report.authorId === userId) {
        throw new Error('Authors cannot vouch for their own community reports.');
    }

    if(report.vouchedUserIds && report.vouchedUserIds.includes(userId)) {
        throw new Error('User has already verified and vouched for this incident.');
    }

    return {
        ...report,
        vouchCount: (report.vouchCount || 0) + 1,
        vouchedUserIds: [...(report.vouchedUserIds || []), userId]
    }
}

export function closeReportByAuthor(report: Report, userId: string): Report {
    if(report.authorId !== userId) {
        throw new Error('Only the original report author can close this report');
    }

    return {
        ...report,
        status: 'COMPLETED',
        closedAt: new Date()
    }
}

export function flagReportAsResolved(report: Report, userId: string): Report {
    if(report.authorId === userId) {
        throw new Error('Authors cannot flag their own community reports for resolution.');
    }

    if(report.vouchedUserIds && !report.vouchedUserIds.includes(userId)) {
        throw new Error('Only users who have vouched for the report can flag it for resolution to ensure they have verified the issue firsthand.');
    }

    if(report.resolutionFlaggedUserIds && report.resolutionFlaggedUserIds.includes(userId)) {
        throw new Error('You have already flagged this incident as resolved.');
    }

    return {
        ...report,
        resolutionFlags: (report.resolutionFlags || 0) + 1,
        resolutionFlaggedUserIds: [...(report.resolutionFlaggedUserIds || []), userId]
    }

}