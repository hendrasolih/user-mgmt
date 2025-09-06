import { useState } from "react";
import type { User } from "../../types/user";

export default function UserForm({
  initialUser, onCancel, onSubmit,
}: { initialUser: User | null; onCancel: () => void; onSubmit: (payload: Partial<User>) => void; }) {
  const [form, setForm] = useState<Partial<User>>(
    initialUser ?? { name: "", username: "", email: "", phone: "", company: { name: "" } }
  );

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    if (name === "company") setForm((f) => ({ ...f, company: { name: value } }));
    else setForm((f) => ({ ...f, [name]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSubmit(form);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Name</label>
          <input name="name" value={form.name ?? ""} onChange={handleChange} required
            className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900" />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Username</label>
          <input name="username" value={form.username ?? ""} onChange={handleChange} required
            className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900" />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Email</label>
          <input type="email" name="email" value={form.email ?? ""} onChange={handleChange} required
            className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900" />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Phone</label>
          <input name="phone" value={form.phone ?? ""} onChange={handleChange} required
            className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900" />
        </div>
        <div className="sm:col-span-2">
          <label className="mb-1 block text-sm font-medium text-gray-700">Company</label>
          <input name="company" value={form.company?.name ?? ""} onChange={handleChange}
            className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900" />
        </div>
      </div>
      <div className="mt-2 flex justify-end gap-2">
        <button type="button" onClick={onCancel} className="rounded-xl px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Cancel</button>
        <button type="submit" className="rounded-xl bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-black">Save</button>
      </div>
    </form>
  );
}
