import { useQuery } from '@tanstack/react-query';
import api from './client';

export interface NamedValue {
  key: string;
  value: number;
}

export interface MonthlyPoint {
  month: string;
  cases: number;
  ecd: number;
  daycare: number;
}

export interface ReportRow {
  metric: string;
  value: number;
  share: number;
  insight: string;
}

export interface DashboardStats {
  total_beneficiaries: number;
  active_cases: number;
  closed_cases: number;
  pending_cases: number;
  open_cases?: number;
  ecd_children: number;
  daycare_admissions: number;
  attendance_rate?: number;
  cases_by_status?: NamedValue[];
  services_breakdown?: NamedValue[];
  gender_breakdown?: NamedValue[];
  monthly_trend?: MonthlyPoint[];
  report_rows?: ReportRow[];
}

export const dashboardApi = {
  stats: () => api.get<{ data: DashboardStats }>('/dashboard/stats'),
};

export function useDashboardStats() {
  return useQuery({
    queryKey: ['dashboard', 'stats'],
    queryFn: async () => {
      const { data } = await dashboardApi.stats();
      return data.data;
    },
  });
}
