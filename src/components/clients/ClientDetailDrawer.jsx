import ClientStatusSelect from "./ClientStatusSelect";

export default function ClientDetailDrawer({
  client,
  onClose,
  updateStatus,
}) {
  if (!client) return null;

  return (
    <div className="fixed inset-0 z-50">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="absolute bottom-0 left-0 right-0 bg-black rounded-t-2xl p-5 animate-slide-up">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-white">
            Client Details
          </h3>
          <button
            onClick={onClose}
            className="text-white/60 text-xl"
          >
            ✕
          </button>
        </div>

        <div className="space-y-3 text-white text-sm">
          <div>
            <span className="text-white/50">Name</span>
            <div>{client.name}</div>
          </div>

          <div>
            <span className="text-white/50">Mobile</span>
            <div>{client.mobile_number}</div>
          </div>

          <div>
            <span className="text-white/50">Address</span>
            <div>
              {client.door_number},{" "}
              {client.street_name || ""}{" "}
              {client.area || ""}{" "}
              {client.locality || ""}{" "}
              {client.district || ""}
            </div>
          </div>

          <div>
            <span className="text-white/50">Pincode</span>
            <div>{client.pincode || "-"}</div>
          </div>

          <div>
            <span className="text-white/50">Status</span>
            <div className="mt-1">
              <ClientStatusSelect
                value={client.client_status}
                onChange={(value) =>
                  updateStatus(client.id, value)
                }
                className="bg-black/30 text-white rounded-lg px-2 py-1"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
