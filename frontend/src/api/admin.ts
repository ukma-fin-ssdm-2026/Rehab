// AI-GENERATED START
import { apiRequest } from './client';

export type ComplaintStatus = 'pending' | 'approved' | 'rejected';
export type ComplaintFilter = ComplaintStatus | 'all';

export type ComplaintParty = { nickname: string; email: string };

export type AdminComplaint = {
  complaint_id: number;
  relationship_id: number;
  reason: string;
  support_comment_id: number | null;
  status: ComplaintStatus;
  created_at: string;
  reviewed_at: string | null;
  reporter: ComplaintParty;
  reported: ComplaintParty;
  evidence: { text: string; created_at: string | null } | null;
};

export type AdminComplaintList = {
  counts: Record<ComplaintFilter, number>;
  items: AdminComplaint[];
  total: number;
  limit: number;
  offset: number;
};

export type AdminOverview = {
  registrations_last_30_days: number;
  active_mentors: number;
  active_relationships: number;
  pending_complaints: number;
  current_date: string;
};

export type TriggerCategory = 'stress' | 'holiday' | 'social' | 'other';

export type TriggerDistribution = {
  period_start: string;
  period_end: string;
  total: number;
  categories: { category: TriggerCategory; count: number; percentage: number }[];
};

export const COMPLAINT_PAGE = 30;

export const fetchComplaints = (status: ComplaintFilter, offset = 0, limit = COMPLAINT_PAGE) =>
  apiRequest<AdminComplaintList>(
    `/admin/complaints?status=${status}&limit=${limit}&offset=${offset}`,
  );

export type ComplaintDetail = AdminComplaint & {
  relationship_started: string;
  relationship_active: boolean;
  previous_complaints: number;
  history: { id: number; admin: string; at: string; action: ComplaintStatus; comment: string | null }[];
};

export const fetchComplaint = (complaintId: number) =>
  apiRequest<ComplaintDetail>(`/admin/complaints/${complaintId}`);

export const decideComplaint = (complaintId: number, decision: ComplaintStatus, comment: string, expected_event: number) =>
  apiRequest<Omit<AdminComplaint, 'reporter' | 'reported' | 'evidence'>>(
    `/admin/complaints/${complaintId}`,
    { method: 'PATCH', body: JSON.stringify({ decision, comment, expected_event }) },
  );

export const fetchOverview = () => apiRequest<AdminOverview>('/admin/overview');

export const fetchTriggerDistribution = () =>
  apiRequest<TriggerDistribution>('/admin/trigger-distribution');
// AI-GENERATED END
