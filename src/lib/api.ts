const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000';

// Types
export interface User {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  dateOfBirth?: string;
  gender?: string;
  bloodType?: string;
  allergies?: string[];
  medications?: string[];
  medicalConditions?: string[];
}

export interface Appointment {
  _id: string;
  userId: string;
  doctorId: {
    _id: string;
    name: string;
    specialty: string;
    hospital?: string;
  };
  date: string;
  time: string;
  status: 'booked' | 'cancelled' | 'completed';
}

export interface Insurance {
  _id: string;
  userId: string;
  provider: string;
  policyNumber: string;
  coverage: { [serviceId: string]: number };
  validFrom: string;
  validTo: string;
}

export interface PriceEstimate {
  basePrice: number;
  coverage: number;
  outOfPocket: number;
}

async function request(path: string, options: RequestInit = {}) {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) } as Record<string,string>;
  if (token) headers['Authorization'] = `Bearer ${token}`;
  const res = await fetch(`${API_BASE}${path}`, {
    headers,
    credentials: 'include',
    ...options,
  });
  const text = await res.text();
  let data = {} as any;
  try { data = text ? JSON.parse(text) : {}; } catch(e) { data = { text }; }
  if (!res.ok) throw new Error(data.message || res.statusText || 'Request failed');
  return data;
}

// Auth
export async function signup(name: string, email: string, password: string) {
  return request('/api/auth/signup', { 
    method: 'POST', 
    body: JSON.stringify({ name, email, password }) 
  });
}

export async function login(email: string, password: string) {
  return request('/api/auth/login', { 
    method: 'POST', 
    body: JSON.stringify({ email, password }) 
  });
}

// Specialists & Appointments
export async function listSpecialists(specialty?: string) {
  const qs = specialty ? `?specialty=${encodeURIComponent(specialty)}` : '';
  return request(`/api/specialists${qs}`);
}

export async function getSlots(doctorId: string, date: string) {
  const qs = `?doctorId=${encodeURIComponent(doctorId)}&date=${encodeURIComponent(date)}`;
  return request(`/api/slots${qs}`);
}

export async function bookAppointment(userId: string, doctorId: string, date: string, time: string) {
  return request('/api/appointments', { 
    method: 'POST', 
    body: JSON.stringify({ userId, doctorId, date, time }) 
  });
}

// Profile
export async function getProfile(): Promise<{ success: boolean; user: User; appointments: Appointment[] }> {
  return request('/api/profile');
}

export async function updateProfile(updates: Partial<User>) {
  return request('/api/profile', { 
    method: 'PUT', 
    body: JSON.stringify(updates) 
  });
}

// Insurance
export async function getInsurance(): Promise<{ success: boolean; insurance: Insurance | null }> {
  return request('/api/insurance');
}

export async function updateInsurance(data: Omit<Insurance, '_id' | 'userId'>) {
  return request('/api/insurance', { 
    method: 'POST', 
    body: JSON.stringify(data) 
  });
}

export async function verifyInsurance(serviceId: string, cost: number) {
  return request('/api/insurance/verify', { 
    method: 'POST', 
    body: JSON.stringify({ serviceId, cost }) 
  });
}

// Reviews
export async function getDoctorReviews(doctorId: string) {
  return request(`/api/reviews/doctor/${doctorId}`);
}

export async function createReview(doctorId: string, rating: number, comment: string) {
  return request('/api/reviews', { 
    method: 'POST', 
    body: JSON.stringify({ doctorId, rating, comment }) 
  });
}

// Prices
export async function getPrices(): Promise<{ 
  success: boolean; 
  prices: { [serviceId: string]: { [hospital: string]: number } } 
}> {
  return request('/api/prices');
}

export async function getPriceEstimate(
  serviceId: string, 
  hospital: string
): Promise<{ success: boolean; estimate: PriceEstimate }> {
  return request(`/api/prices/estimate/${serviceId}?hospital=${encodeURIComponent(hospital)}`);
}

// Files
export async function uploadFile(token: string | null, file: File) {
  const form = new FormData();
  form.append('file', file);
  const res = await fetch(`${API_BASE}/api/upload`, {
    method: 'POST',
    headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    body: form,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Upload failed');
  return data;
}

export default {
  signup,
  login,
  listSpecialists,
  getSlots,
  bookAppointment,
  uploadFile,
  getProfile,
  updateProfile,
  getInsurance,
  updateInsurance,
  verifyInsurance,
  getDoctorReviews,
  createReview,
  getPrices,
  getPriceEstimate
};