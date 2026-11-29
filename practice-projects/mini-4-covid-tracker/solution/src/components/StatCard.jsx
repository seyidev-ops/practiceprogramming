const fmt = (n) => (n ?? 0).toLocaleString();

export default function StatCard({ title, today, total, color, selected, onClick }) {
  return (
    <button className={`stat ${selected ? 'selected' : ''}`} style={{ '--c': color }} onClick={onClick}>
      <h3>{title}</h3>
      <div className="today">+{fmt(today)} today</div>
      <div className="total">{fmt(total)}</div>
    </button>
  );
}
