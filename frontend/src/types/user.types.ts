// User Roles
export type UserRole = "user" | "admin";

// User Status
export type UserStatus = "active" | "blocked";

// User Interface
export interface User {
  _id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  phone?: string;
  status: UserStatus;
  createdAt: string;
  updatedAt: string;
}

// User Profile
export interface UserProfile {
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
}

// Update User Request
export interface UpdateUserRequest {
  name?: string;
  phone?: string;
  avatar?: string;
}

// Admin User List
export interface AdminUser extends User {
  totalBookings?: number;
}
