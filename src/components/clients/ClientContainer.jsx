import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import ClientMobileList from "./ClientMobileList";
import ClientDesktopTable from "./ClientDesktopTable";
import ClientFilters from "./ClientFilters";
import ClientDetailDrawer from "./ClientDetailDrawer";

export default function ClientContainer() {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const [selectedClient, setSelectedClient] = useState(null);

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

      // keep drawer data in sync if open
      setSelectedClient((prev) =>
        prev && prev.id === id
          ? { ...prev, client_status: status }
          : prev
      );
    }
  };

  // 🔍 APPLY SEARCH + STATUS FILTER
  const visibleClients = clients
    .filter((c) => {
      const q = search.toLowerCase();
      return (
        c.name.toLowerCase().includes(q) ||
        c.mobile_number.includes(q)
      );
    })
    .filter((c) =>
      statusFilter === "all"
        ? true
        : c.client_status === statusFilter
    );

  if (loading) {
    return <p>Loading clients...</p>;
  }

  return (
    <div className="glass" style={{ padding: 24 }}>
      <h2>Clients</h2>

      {/* 🔍 SEARCH + FILTERS */}
      <ClientFilters
        search={search}
        setSearch={setSearch}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
      />

      {/* 📱 / 💻 RESPONSIVE LIST */}
      {isMobile ? (
        <ClientMobileList
          clients={visibleClients}
          updateStatus={updateStatus}
          onSelectClient={setSelectedClient}
        />
      ) : (
        <ClientDesktopTable
          clients={visibleClients}
          updateStatus={updateStatus}
        />
      )}

      {/* 📱 MOBILE DETAIL DRAWER */}
      {isMobile && (
        <ClientDetailDrawer
          client={selectedClient}
          onClose={() => setSelectedClient(null)}
          updateStatus={updateStatus}
        />
      )}
    </div>
  );
}
