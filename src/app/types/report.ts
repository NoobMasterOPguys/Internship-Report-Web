export interface Report {
  id: string;
  studentName: string;
  date: string;
  activity: string;
  description: string;
  document: string;
  status: "Draft" | "Submitted";
  createdAt: string;
}
