import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { usersApi } from "../services/users";
import type { User } from "../types/user";

export function useUsers() {
  return useQuery({ queryKey: ["users"], queryFn: usersApi.list });
}

export function useCreateUser() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: usersApi.create,
    onSuccess: (created) => {
      qc.setQueryData<User[]>(["users"], (old = []) => {
        const maxId = old.reduce((m, u) => Math.max(m, u.id), 0);
        return [{ ...created, id: created.id ?? maxId + 1 }, ...old];
      });
    },
    onSettled: () => {
      qc.invalidateQueries({ queryKey: ["users"] });
    },
  });
}

export function useUpdateUser() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: usersApi.update,
    onSuccess: (updated) => {
      qc.setQueryData<User[]>(["users"], (old = []) =>
        old.map((u) => (u.id === (updated as any).id ? { ...u, ...(updated as any) } : u))
      );
    },
    onSettled: () => {
      qc.invalidateQueries({ queryKey: ["users"] });
    },
  });
}

export function useDeleteUser() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (user: User) => usersApi.remove(user.id),
    onSuccess: (_, removedUser) => {
      qc.setQueryData<User[]>(["users"], (old = []) => old.filter((u) => u.id !== removedUser.id));
    },
    onSettled: () => {
      qc.invalidateQueries({ queryKey: ["users"] });
    },
  });
}
