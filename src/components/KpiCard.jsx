export default function KpiCard({ title, value, subtitle }) {
    return (
      <div className="card shadow-sm h-100">
        <div className="card-body">
          <div className="fw-semibold text-muted">{title}</div>
          <div className="display-6">{value ?? "—"}</div>
          {subtitle && <div className="small text-secondary">{subtitle}</div>}
        </div>
      </div>
    );
  }
  