export default function Campo({ label, children }) {
  return <label className="campo"><span>{label}</span>{children}</label>;
}
export function StatusBadge({ status }) {
  return <span className={`badge ${status}`}>{status}</span>;
}
