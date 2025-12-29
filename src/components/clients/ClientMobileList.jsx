import ClientStatusSelect from "./ClientStatusSelect";

export default function ClientMobileList({
  clients,
  updateStatus,
  onSelectClient,
}) {
  return (
    <div className="space-y-3 mt-4">
      {clients.map((c) => (
        <div
          key={c.id}
          onClick={() => onSelectClient(c)}
          className="bg-white/5 backdrop-blur border border-white/10 rounded-xl p-4 cursor-pointer"
        >
          <div className="flex justify-between items-start gap-4">
            <div>
              <div className="font-semibold text-white">
                {c.name}
              </div>
              <div className="text-sm text-white/60">
                {c.mobile_number}
              </div>
              <div className="text-xs text-white/50 mt-1">
                {c.area || "-"}
              </div>
            </div>

            <ClientStatusSelect
              value={c.client_status}
              onChange={(value) =>
                updateStatus(c.id, value)
              }
              className="bg-black/30 text-white text-sm rounded-lg px-2 py-1"
            />
          </div>
        </div>
      ))}
    </div>
  );
}
