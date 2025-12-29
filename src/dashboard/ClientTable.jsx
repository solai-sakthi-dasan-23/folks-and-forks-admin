import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export default function ClientTable() {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);

  const [isMobile, setIsMobile] = useState(
    window.innerWidth < 768
  );

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener("resize", handleResize);
    return () =>
      window.removeEventListener("resize", handleResize);
  }, []);


  useEffect(() => {
    fetchClients();
  }, []);

  const fetchClients = async () => {
    const { data, error } = await supabase
      .from("client_details")
      .select("*")
      .order("id", { ascending: false });

    if (!error) {
      setClients(data || []);
    }

    setLoading(false);
  };

  const updateStatus = async (id, status) => {
    const { error } = await supabase
      .from("client_details")
      .update({ client_status: status })
      .eq("id", id);

    if (!error) {
      setClients((prev) =>
        prev.map((c) =>
          c.id === id ? { ...c, client_status: status } : c
        )
      );
    }
  };

  if (loading) {
    return <p>Loading clients...</p>;
  }

  return (
    <div className="glass" style={{ padding: 24 }}>
      <h2>Clients</h2>

      {isMobile ? (
        /* ===================== */
        /* MOBILE CARD LAYOUT */
        /* ===================== */
        <div className="space-y-3 mt-4">
          {clients.map((c) => (
            <div
              key={c.id}
              className="bg-white/5 backdrop-blur border border-white/10 rounded-xl p-4"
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

                <select
                  value={c.client_status}
                  onChange={(e) =>
                    updateStatus(c.id, e.target.value)
                  }
                  className="bg-black/30 text-white text-sm rounded-lg px-2 py-1"
                >
                  <option value="new">New</option>
                  <option value="contacted">Contacted</option>
                  <option value="active">Active</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* ===================== */
        /* DESKTOP TABLE */
        /* ===================== */
        <div className="mt-4 overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Mobile</th>
                <th>Area</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {clients.map((c) => (
                <tr key={c.id}>
                  <td>{c.name}</td>
                  <td>{c.mobile_number}</td>
                  <td>{c.area || "-"}</td>
                  <td>
                    <select
                      value={c.client_status}
                      onChange={(e) =>
                        updateStatus(c.id, e.target.value)
                      }
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="active">Active</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

    </div>
  );
}
