import ClientStatusSelect from "./ClientStatusSelect";

export default function ClientDesktopTable({
  clients,
  updateStatus,
}) {
  return (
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
                <ClientStatusSelect
                  value={c.client_status}
                  onChange={(value) =>
                    updateStatus(c.id, value)
                  }
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
