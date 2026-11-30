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
  return data;
}

export function logoutLocal(): void {
  localStorage.removeItem("token");
}

export function isLoggedIn(): boolean {
  return Boolean(localStorage.getItem("token"));
}
