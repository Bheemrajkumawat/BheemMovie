import api from "./axios";
import { API_ENDPOINTS } from "./endpoints";

export interface AuthUser {
  _id: string;
  name: string;
  email: string;
  role: "user" | "admin";
  avatar?: string;
  phone?: string;
  status: "active" | "blocked";
  createdAt: string;
  updatedAt: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface AuthApiResponse {
  success: boolean;
  message: string;
  data: {
    user: AuthUser;
    token: string;
  };
}

export interface MeApiResponse {
  success: boolean;
  message: string;
  data: {
    user: AuthUser;
  };
}

export interface UpdateProfilePayload {
  name?: string;
  phone?: string;
  avatarFile?: File | null;
}

export function getStoredUser(): AuthUser | null {
  const raw = localStorage.getItem("user");
  if (!raw) return null;
  try {
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
}

export function setStoredUser(user: AuthUser): void {
  localStorage.setItem("user", JSON.stringify(user));
}

export async function registerApi(
  payload: RegisterPayload,
): Promise<AuthApiResponse> {
  const { data } = await api.post<AuthApiResponse>(
    API_ENDPOINTS.AUTH.REGISTER,
    payload,
  );
  if (data.data?.token) {
    localStorage.setItem("token", data.data.token);
  }
  if (data.data?.user) {
    setStoredUser(data.data.user);
  }
  return data;
}

export async function loginApi(
  payload: LoginPayload,
): Promise<AuthApiResponse> {
  const { data } = await api.post<AuthApiResponse>(
    API_ENDPOINTS.AUTH.LOGIN,
    payload,
  );
  if (data.data?.token) {
    localStorage.setItem("token", data.data.token);
  }
  if (data.data?.user) {
    setStoredUser(data.data.user);
  }
  return data;
}

export async function getMeApi(): Promise<AuthUser> {
  const { data } = await api.get<MeApiResponse>(API_ENDPOINTS.AUTH.ME);
  if (data.data?.user) {
    setStoredUser(data.data.user);
  }
  return data.data.user;
}

export async function updateProfileApi(
  payload: UpdateProfilePayload,
): Promise<AuthUser> {
  const formData = new FormData();
  if (payload.name !== undefined) {
    formData.append("name", payload.name);
  }
  if (payload.phone !== undefined) {
    formData.append("phone", payload.phone);
  }
  if (payload.avatarFile) {
    formData.append("avatar", payload.avatarFile);
  }

  const { data } = await api.put<MeApiResponse>(
    API_ENDPOINTS.AUTH.PROFILE,
    formData,
  );
  if (data.data?.user) {
    setStoredUser(data.data.user);
  }
  return data.data.user;
}

export function logoutLocal(): void {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
}

export function isLoggedIn(): boolean {
  return Boolean(localStorage.getItem("token"));
}
