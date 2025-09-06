export default function Pagination({
  page, setPage, totalPages,
}: { page: number; setPage: (p: number) => void; totalPages: number; }) {
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  return (
    <div className="mt-4 flex items-center justify-between">
      <div className="text-sm text-gray-600">
        Page <span className="rounded-full bg-gray-100 px-2 py-0.5">{page}</span> of{" "}
        <span className="rounded-full bg-gray-100 px-2 py-0.5">{totalPages}</span>
      </div>
      <div className="flex items-center gap-1">
        <button onClick={() => setPage(Math.max(1, page - 1))}
          className="rounded-xl border border-gray-200 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50"
          disabled={page === 1}>Prev</button>
        {pages.map((p) => (
          <button key={p} onClick={() => setPage(p)}
            className={`rounded-xl px-3 py-1.5 text-sm ${p === page ? "bg-gray-900 text-white" : "text-gray-700 hover:bg-gray-100"}`}>
            {p}
          </button>
        ))}
        <button onClick={() => setPage(Math.min(totalPages, page + 1))}
          className="rounded-xl border border-gray-200 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50"
          disabled={page === totalPages}>Next</button>
      </div>
    </div>
  );
}
