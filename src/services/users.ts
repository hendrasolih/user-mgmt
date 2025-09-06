import { api } from "./apiClient";
import type { NewUser, User } from "../types/user";

export const usersApi = {
  list: () => api.get<User[]>("/users"),
  create: (u: NewUser) => api.post<User>("/users", u),
  update: (u: User) => api.put<User>(`/users/${u.id}`, u),
  remove: (id: number) => api.del(`/users/${id}`),
};
