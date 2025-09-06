import { useMemo, useState } from "react";
import { useCreateUser, useDeleteUser, useUpdateUser, useUsers } from "../hooks/useUsers";
import UsersTable from "../components/users/UsersTable";
import Modal from "../components/common/Modal";
import Spinner from "../components/common/Spinner";
import Pagination from "../components/common/Pagination";
import SearchInput from "../components/common/SearchInput";
import UserForm from "../components/users/UserForm";
import type { User } from "../types/user";

export default function UsersPage() {
  const { data = [], isLoading, isError, error } = useUsers();
  const createMutation = useCreateUser();
  const updateMutation = useUpdateUser();
  const deleteMutation = useDeleteUser();

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<User | null>(null);

  function resetPaging() { setPage(1); }

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return data;
    return data.filter((u) => u.name.toLowerCase().includes(term));
  }, [data, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const current = filtered.slice((page - 1) * pageSize, (page - 1) * pageSize + pageSize);

  function onCreate() { setEditing(null); setOpen(true); }
  function onEdit(u: User) { setEditing(u); setOpen(true); }
  function onDelete(u: User) { if (confirm(`Delete ${u.name}?`)) deleteMutation.mutate(u); }

  return (
    <>
      <div className="mb-4 flex items-end justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-gray-900">Users</h2>
          <p className="text-sm text-gray-500">{filtered.length} users</p>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={pageSize}
            onChange={(e) => { setPageSize(Number(e.target.value)); resetPaging(); }}
            className="h-9 rounded-xl border border-gray-200 px-3 text-sm text-gray-700 focus:outline-none"
            title="Rows per page"
          >
            {[5, 10, 20, 50].map((n) => (<option key={n} value={n}>{n}</option>))}
          </select>
          <button onClick={onCreate} className="rounded-2xl bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-black">
            Add user
          </button>
        </div>
      </div>

      <div className="mb-4">
        <SearchInput value={search} onChange={(v) => { setSearch(v); resetPaging(); }} />
      </div>

      {isLoading ? (
        <Spinner />
      ) : isError ? (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          Error loading users: {String((error as Error)?.message ?? "Unknown error")}
        </div>
      ) : current.length === 0 ? (
        <div className="py-16 text-center text-sm text-gray-600">No users found. Try adjusting your search.</div>
      ) : (
        <>
          <UsersTable users={current} onEdit={onEdit} onDelete={onDelete} />
          <Pagination page={page} setPage={setPage} totalPages={totalPages} />
        </>
      )}

      <Modal open={open} onClose={() => { setOpen(false); setEditing(null); }} title={editing ? "Edit user" : "Add user"}>
        <UserForm
          initialUser={editing}
          onCancel={() => { setOpen(false); setEditing(null); }}
          onSubmit={(payload) => {
            if (editing) updateMutation.mutate({ ...editing, ...payload });
            else createMutation.mutate(payload as any);
            setOpen(false);
          }}
        />
      </Modal>
    </>
  );
}
