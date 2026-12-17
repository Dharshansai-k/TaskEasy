export default function StatsCard({ label, value, note, icon: Icon, tone }) {
  return (
    <article className={`stats-card stats-${tone}`}>
      <div className="stats-top">
        <span>{label}</span>
        <div className="stats-icon"><Icon size={18} /></div>
      </div>
      <div className="stats-value">{value}</div>
      <div className="stats-note">{note}</div>
    </article>
  );
}
