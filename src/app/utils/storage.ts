import { Report } from "../types/report";

export const storage = {
  getReports: (): Report[] => {
    const reports = localStorage.getItem("internship_reports");
    return reports ? JSON.parse(reports) : [];
  },

  saveReport: (report: Report): void => {
    const reports = storage.getReports();
    const existingIndex = reports.findIndex((r) => r.id === report.id);

    if (existingIndex >= 0) {
      reports[existingIndex] = report;
    } else {
      reports.push(report);
    }

    localStorage.setItem("internship_reports", JSON.stringify(reports));
  },

  deleteReport: (id: string): void => {
    const reports = storage.getReports();
    const filtered = reports.filter((r) => r.id !== id);
    localStorage.setItem("internship_reports", JSON.stringify(filtered));
  },

  getReportById: (id: string): Report | undefined => {
    const reports = storage.getReports();
    return reports.find((r) => r.id === id);
  },

  getReportsByStudent: (studentName: string): Report[] => {
    const reports = storage.getReports();
    return reports.filter((r) => r.studentName === studentName);
  },
};
