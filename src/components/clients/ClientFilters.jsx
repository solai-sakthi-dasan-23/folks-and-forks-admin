export default function ClientFilters({
  search,
  setSearch,
  statusFilter,
  setStatusFilter,
}) {
  return (
    <div className="mt-4 mb-4">
      {/* Search */}
      <input
        type="text"
        placeholder="Search name or mobile…"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full px-3 py-2 rounded-lg bg-black/30 text-white placeholder-white/50 mb-3"
      />

      {/* Status Filters */}
      <div className="flex flex-wrap gap-2">
        {["all", "new", "contacted", "active", "cancelled"].map(
          (s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1 text-sm rounded-full transition ${
                statusFilter === s
                  ? "bg-green-600 text-white"
                  : "bg-white/10 text-white/70"
              }`}
            >
              {s}
            </button>
          )
        )}
      </div>
    </div>
  );
}
