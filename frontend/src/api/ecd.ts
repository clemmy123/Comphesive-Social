import { fetchList, createRecord } from './crud';

export interface EcdChild {
  id: string;
  registration_number: string;
  full_name: string;
  date_of_birth: string;
  gender: string;
  admission_date: string;
  status: string;
  center?: { name: string };
}

export interface EcdParent {
  id: string;
  full_name: string;
  phone: string;
  relationship: string;
  nida_number?: string;
}

export interface EcdGrowth {
  id: string;
  ecd_child_id: string;
  recorded_at: string;
  weight_kg: number;
  height_cm: number;
  muac_cm?: number;
  child?: { full_name: string };
}

export interface EcdAttendance {
  id: string;
  ecd_child_id: string;
  date: string;
  status: string;
  child?: { full_name: string };
}

export interface EcdHealth {
  id: string;
  ecd_child_id: string;
  record_date: string;
  condition: string;
  treatment?: string;
  child?: { full_name: string };
}

export interface EcdStaff {
  id: string;
  full_name: string;
  role: string;
  phone: string;
  center?: { name: string };
}

const base = '/ecd';

export const ecdApi = {
  children: {
    list: (params?: Record<string, string>) => fetchList<EcdChild>(`${base}/children`, params),
    create: (data: object) => createRecord<EcdChild>(`${base}/children`, data),
  },
  parents: {
    list: (params?: Record<string, string>) => fetchList<EcdParent>(`${base}/parents`, params),
    create: (data: object) => createRecord<EcdParent>(`${base}/parents`, data),
  },
  growth: {
    list: (params?: Record<string, string>) => fetchList<EcdGrowth>(`${base}/growth`, params),
    create: (data: object) => createRecord<EcdGrowth>(`${base}/growth`, data),
  },
  attendance: {
    list: (params?: Record<string, string>) => fetchList<EcdAttendance>(`${base}/attendance`, params),
    create: (data: object) => createRecord<EcdAttendance>(`${base}/attendance`, data),
  },
  health: {
    list: (params?: Record<string, string>) => fetchList<EcdHealth>(`${base}/health`, params),
    create: (data: object) => createRecord<EcdHealth>(`${base}/health`, data),
  },
  staff: {
    list: (params?: Record<string, string>) => fetchList<EcdStaff>(`${base}/staff`, params),
    create: (data: object) => createRecord<EcdStaff>(`${base}/staff`, data),
  },
  reports: {
    summary: () => fetchList<Record<string, unknown>>(`${base}/reports/summary`),
  },
};
