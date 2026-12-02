export type RecordStatus = 'Open' | 'Active' | 'Completed';

export interface WorkItem {
  id: string;
  title: string;
  owner: string;
  priority: 'High' | 'Normal';
  status: RecordStatus;
  createdAt: string;
}
