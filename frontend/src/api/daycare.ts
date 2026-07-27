import { fetchList, createRecord } from './crud';

export interface DaycareAdmission {
  id: string;
  child_name: string;
  admission_date: string;
  status: string;
  center?: { name: string };
}

export interface DaycareAttendance {
  id: string;
  admission_id: string;
  date: string;
  check_in?: string;
  check_out?: string;
  status: string;
  admission?: { child_name: string };
}

export interface DaycareActivity {
  id: string;
  activity_date: string;
  title: string;
  description?: string;
}

export interface DaycareMeal {
  id: string;
  meal_date: string;
  meal_type: string;
  menu: string;
  consumed: boolean;
}

export interface DaycarePayment {
  id: string;
  amount: number;
  payment_date: string;
  method: string;
  receipt_number: string;
  status: string;
}

export interface DaycareMessage {
  id: string;
  message: string;
  created_at: string;
  admission?: { child_name: string };
}

const base = '/daycare';

export const daycareApi = {
  admissions: {
    list: (params?: Record<string, string>) => fetchList<DaycareAdmission>(`${base}/admissions`, params),
    create: (data: object) => createRecord<DaycareAdmission>(`${base}/admissions`, data),
  },
  attendance: {
    list: (params?: Record<string, string>) => fetchList<DaycareAttendance>(`${base}/attendance`, params),
    create: (data: object) => createRecord<DaycareAttendance>(`${base}/attendance`, data),
  },
  activities: {
    list: (params?: Record<string, string>) => fetchList<DaycareActivity>(`${base}/activities`, params),
    create: (data: object) => createRecord<DaycareActivity>(`${base}/activities`, data),
  },
  meals: {
    list: (params?: Record<string, string>) => fetchList<DaycareMeal>(`${base}/meals`, params),
    create: (data: object) => createRecord<DaycareMeal>(`${base}/meals`, data),
  },
  payments: {
    list: (params?: Record<string, string>) => fetchList<DaycarePayment>(`${base}/payments`, params),
    create: (data: object) => createRecord<DaycarePayment>(`${base}/payments`, data),
  },
  messages: {
    list: (params?: Record<string, string>) => fetchList<DaycareMessage>(`${base}/messages`, params),
    create: (data: object) => createRecord<DaycareMessage>(`${base}/messages`, data),
  },
};
