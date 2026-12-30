import { jwtDecode } from "jwt-decode";
import { fetchWithAuth, getAccessToken } from "./apiClient";
import { API_ENDPOINTS } from "./apiConfig";
import type {
  User,
  UpdateUserRequest,
  ChangePasswordRequest,
  UserActivityStats,
} from "@/types";

interface JwtPayload {
  userId: string;
}

export const getUserIdFromToken = (): string | null => {
  const token = getAccessToken();
  if (!token) return null;

  try {
    const decoded = jwtDecode<JwtPayload>(token);
    return decoded.userId || null;
  } catch {
    return null;
  }
};

export const getProfile = async (): Promise<User> => {
  return await fetchWithAuth(API_ENDPOINTS.USER.GET_PROFILE);
};

export const getAllUsers = async (): Promise<User[]> => {
  const users = (await fetchWithAuth(API_ENDPOINTS.USER.GET_ALL)) as User[];
  // Chỉ hiển thị user thường, không hiển thị admin
  return users.filter((user: User) => user.role !== "admin");
};

export const getUserById = async (id: string): Promise<User> => {
  return await fetchWithAuth(API_ENDPOINTS.USER.GET_BY_ID(id));
};

export const updateUser = async (
  id: string,
  data: UpdateUserRequest,
): Promise<User> => {
  return await fetchWithAuth(API_ENDPOINTS.USER.UPDATE_PROFILE, {
    method: "PUT",
    body: JSON.stringify(data),
  });
};

export const deleteUser = async (id: string): Promise<void> => {
  return await fetchWithAuth(API_ENDPOINTS.USER.DELETE(id), {
    method: "DELETE",
  });
};

export const changePassword = async (
  data: ChangePasswordRequest,
): Promise<void> => {
  return await fetchWithAuth(API_ENDPOINTS.USER.CHANGE_PASSWORD, {
    method: "PUT",
    body: JSON.stringify(data),
  });
};

export const getUserActivityStats = async (): Promise<UserActivityStats> => {
  return await fetchWithAuth(API_ENDPOINTS.USER.GET_ACTIVITY_STATS);
};
