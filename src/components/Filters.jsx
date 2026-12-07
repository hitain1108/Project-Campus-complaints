import { CATEGORIES, PRIORITIES, STATUSES } from "../constants";

export default function Filters({ filters, setFilters, myOnly, setMyOnly, onReset }) {
  const set = (field) => (e) => setFilters((f) => ({ ...f, [field]: e.target.value }));

  return (
    <div>
      <div className="filters">
        <input
          type="search"
          placeholder="Search by student name"
          aria-label="Search by student name"
          value={filters.search}
          onChange={set("search")}
        />
        <select aria-label="Category" value={filters.category} onChange={set("category")}>
          <option value="">Any category</option>
          {CATEGORIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <select aria-label="Priority" value={filters.priority} onChange={set("priority")}>
          <option value="">Any priority</option>
          {PRIORITIES.map((p) => (
            <option key={p}>{p}</option>
          ))}
        </select>
        <select aria-label="Status" value={filters.status} onChange={set("status")}>
          <option value="">Any status</option>
          {STATUSES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <select aria-label="Sort" value={filters.sort} onChange={set("sort")}>
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
        </select>
      </div>
      <div className="filters-actions">
        <button
          className={`btn toggle ${myOnly ? "active" : ""}`}
          onClick={() => setMyOnly((v) => !v)}
          aria-pressed={myOnly}
        >
          My complaints
        </button>
        <button className="btn link" onClick={onReset}>
          Clear filters
        </button>
      </div>
    </div>
  );
}
