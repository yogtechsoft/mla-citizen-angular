export interface User {
  id: number; firstName: string; lastName: string; mobile: string;
  email?: string; role: string; assignedWard?: string;
}
export interface Application {
  applicationNumber: string; firstName: string; lastName: string; mobile: string;
  email?: string; ward: string; constituency: string; queryText: string;
  status: string; submittedAt: string; updatedAt: string;
}
export interface HistoryItem {
  applicationNumber: string; level: string; action: string;
  remarks: string; actionAt: string; actorName: string;
}
export interface Dashboard {
  total?: number;
  pending?: number;
  approved?: number;
  rejected?: number;
}
