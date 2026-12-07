import { STATUSES } from "../constants";

const slug = (s) => s.toLowerCase().replace(/\s+/g, "-");

const formatDate = (iso) =>
  new Date(iso).toLocaleString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

export default function ComplaintCard({ complaint, onStatusChange, isMine }) {
  const { id, studentName, title, category, description, priority, status, createdAt } =
    complaint;
  const locked = status === "Resolved";

  return (
    <article className={`item p-${slug(priority)}`}>
      <div>
        <h3>{title}</h3>
        <div className="meta">
          {category} · {priority} priority · {studentName}
          {isMine ? " (you)" : ""} · {formatDate(createdAt)}
        </div>
      </div>

      <p className="desc">{description}</p>

      <div className="side">
        <span className={`status-tag status-${slug(status)}`}>{status}</span>
        <select
          aria-label={`Status of ${title}`}
          value={status}
          onChange={(e) => onStatusChange(id, e.target.value)}
        >
          {STATUSES.map((s) => (
            <option key={s} value={s} disabled={locked && s === "Pending"}>
              {s}
            </option>
          ))}
        </select>
        {locked && <span className="lock">Can't be reopened as Pending.</span>}
      </div>
    </article>
  );
}
