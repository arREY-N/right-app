import { logError } from "@/core/hooks/useError";
import { IDatabaseDriver } from "@/core/interfaces/IDatabaseDriver";
import { createReport, Report } from "@/features/shared/report-domain/models/Report";
import { reportRepo } from "../reportRepo";

jest.mock("@/core/hooks/useError", () => ({
	logError: jest.fn(),
}));

const mockedLogError = logError as jest.MockedFunction<typeof logError>;

const validLocation: Report["location"] = {
	street: "  123 Main St   ",
	barangay: 12,
	city: "Caloocan",
	region: "NCR",
	latitude: 14.654,
	longitude: 120.983,
};

const createSampleReport = (): Report =>
	createReport({
		id: "report-1",
		authorId: "user-1",
		problemType: "Infrastructure Damage",
		description: "Pothole blocks the lane near the intersection",
		proofImageURL: ["https://example.com/proof-1.jpg"],
		location: validLocation,
	});

describe("reportRepo", () => {
	beforeEach(() => {
		jest.clearAllMocks();
	});

	const createDbDriver = (): jest.Mocked<IDatabaseDriver> => ({
		getAll: jest.fn(),
		getById: jest.fn(),
		create: jest.fn(),
		delete: jest.fn(),
	});

	it("returns all reports from the database driver", async () => {
		const dbDriver = createDbDriver();
		const reports = [createSampleReport()];
		dbDriver.getAll.mockResolvedValue(reports);

		const repo = reportRepo(dbDriver);

		await expect(repo.getAll()).resolves.toEqual(reports);
		expect(dbDriver.getAll).toHaveBeenCalledWith("reports");
		expect(mockedLogError).not.toHaveBeenCalled();
	});

	it("returns a report by id from the database driver", async () => {
		const dbDriver = createDbDriver();
		const report = createSampleReport();
		dbDriver.getById.mockResolvedValue(report);

		const repo = reportRepo(dbDriver);

		await expect(repo.getById(report.id)).resolves.toEqual(report);
		expect(dbDriver.getById).toHaveBeenCalledWith("reports", report.id);
		expect(mockedLogError).not.toHaveBeenCalled();
	});

	it("writes a report through the database driver and returns the created record", async () => {
		const dbDriver = createDbDriver();
		const report = createSampleReport();
		dbDriver.create.mockResolvedValue(report as Parameters<ReturnType<typeof reportRepo>["write"]>[0]);

		const repo = reportRepo(dbDriver);

		await expect(repo.write(report as Parameters<typeof repo.write>[0])).resolves.toEqual(report);
		expect(dbDriver.create).toHaveBeenCalledWith("reports", report);
		expect(mockedLogError).not.toHaveBeenCalled();
	});

	it("deletes a report through the database driver", async () => {
		const dbDriver = createDbDriver();
		dbDriver.delete.mockResolvedValue(undefined);

		const repo = reportRepo(dbDriver);

		await expect(repo.delete("report-1")).resolves.toBeUndefined();
		expect(dbDriver.delete).toHaveBeenCalledWith("reports", "report-1");
		expect(mockedLogError).not.toHaveBeenCalled();
	});

	it("logs and rethrows driver errors when fetching all reports", async () => {
		const dbDriver = createDbDriver();
		const error = new Error("database offline");
		dbDriver.getAll.mockRejectedValue(error);

		const repo = reportRepo(dbDriver);

		await expect(repo.getAll()).rejects.toThrow(error);
		expect(mockedLogError).toHaveBeenCalledWith(
			"Error fetching all reports: Error: database offline",
			"reportRepo.getAll"
		);
	});

	it("logs and rethrows driver errors when fetching a report by id", async () => {
		const dbDriver = createDbDriver();
		const error = new Error("missing report");
		dbDriver.getById.mockRejectedValue(error);

		const repo = reportRepo(dbDriver);

		await expect(repo.getById("report-1")).rejects.toThrow(error);
		expect(mockedLogError).toHaveBeenCalledWith(
			'Error fetching report with ID "report-1": Error: missing report',
			"reportRepo.getById"
		);
	});

	it("logs and rethrows driver errors when writing a report", async () => {
		const dbDriver = createDbDriver();
		const report = createSampleReport();
		const error = new Error("write failed");
		dbDriver.create.mockRejectedValue(error);

		const repo = reportRepo(dbDriver);

		await expect(repo.write(report as Parameters<typeof repo.write>[0])).rejects.toThrow(error);
		expect(mockedLogError).toHaveBeenCalledWith(
			"Error creating report: Error: write failed",
			"reportRepo.write"
		);
	});

	it("logs and rethrows driver errors when deleting a report", async () => {
		const dbDriver = createDbDriver();
		const error = new Error("delete failed");
		dbDriver.delete.mockRejectedValue(error);

		const repo = reportRepo(dbDriver);

		await expect(repo.delete("report-1")).rejects.toThrow(error);
		expect(mockedLogError).toHaveBeenCalledWith(
			'Error deleting report with ID "report-1": Error: delete failed',
			"reportRepo.delete"
		);
	});
});
