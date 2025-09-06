import type { User } from "../../types/user";

export default function UsersTable({
  users, onEdit, onDelete,
}: { users: User[]; onEdit: (u: User) => void; onDelete: (u: User) => void; }) {
  return (
    <div className="rounded-2xl bg-white shadow-sm ring-1 ring-gray-200">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Name</th>
            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Username</th>
            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Email</th>
            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Phone</th>
            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Company</th>
            <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 bg-white">
          {users.map((u) => (
            <tr key={u.id} className="hover:bg-gray-50/60">
              <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-900">{u.name}</td>
              <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-700">{u.username}</td>
              <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-700">{u.email}</td>
              <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-700">{u.phone}</td>
              <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-700">{u.company?.name ?? "—"}</td>
              <td className="whitespace-nowrap px-6 py-4 text-right text-sm">
                <div className="flex justify-end gap-2">
                  <button onClick={() => onEdit(u)} className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 hover:text-gray-900" title="Edit">✎</button>
                  <button onClick={() => onDelete(u)} className="rounded-lg p-2 text-red-600 hover:bg-red-50" title="Delete">🗑</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
        </table>
      </div>
    </div>
  );
}
