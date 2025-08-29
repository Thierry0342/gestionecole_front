// src/components/KpiCard.jsx
export default function KpiCard({ title, value, icon, color }) {
  const cardClassName = `kpi-card ${color}`;

  return (
    <div className={cardClassName}>
      <div>
        <h2 className="value">{value}</h2>
        <p className="title">{title}</p>
      </div>
      <div className="icon">
        {icon}
      </div>
    </div>
  );
}