import { supabase } from "../lib/supabase";
import ClientTable from "./ClientTable";
import ClientContainer from "../components/clients/ClientContainer";


export default function Dashboard() {
  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = "/";
  };

  return (
    <div className="dashboard">
      <div
        className="glass"
        style={{
          padding: 24,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 24,
        }}
      >
        <div>
          <h1>Admin Dashboard</h1>
          <p>Manage customer records and statuses</p>
        </div>

        <button onClick={handleLogout}>Logout</button>
      </div>

      <ClientContainer />
    </div>
  );
}
