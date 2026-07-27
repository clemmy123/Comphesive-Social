import api from './client';

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
}

export function buildListParams(params: Record<string, string | number | undefined>) {
  const search = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== '') search.set(k, String(v));
  });
  return search.toString();
}

export async function fetchList<T>(endpoint: string, params?: Record<string, string | number | undefined>) {
  const qs = params ? `?${buildListParams(params)}` : '';
  const { data } = await api.get<PaginatedResponse<T>>(`${endpoint}${qs}`);
  return data;
}

export async function createRecord<T>(endpoint: string, payload: object) {
  const { data } = await api.post<{ data: T }>(endpoint, payload);
  return data.data;
}

export async function updateRecord<T>(endpoint: string, id: string, payload: object) {
  const { data } = await api.put<{ data: T }>(`${endpoint}/${id}`, payload);
  return data.data;
}

export async function deleteRecord(endpoint: string, id: string) {
  await api.delete(`${endpoint}/${id}`);
}
