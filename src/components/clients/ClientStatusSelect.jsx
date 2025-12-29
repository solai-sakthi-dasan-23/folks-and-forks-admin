export default function ClientStatusSelect({
  value,
  onChange,
  className = "",
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={className}
    >
      <option value="new">New</option>
      <option value="contacted">Contacted</option>
      <option value="active">Active</option>
      <option value="cancelled">Cancelled</option>
    </select>
  );
}
