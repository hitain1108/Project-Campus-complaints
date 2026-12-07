export default function EmptyState({ hasAny, myOnly }) {
  if (!hasAny) {
    return (
      <div className="empty">
        <h3>No complaints filed yet</h3>
        <p className="muted">
          Anything reported through the form on the left will show up here.
        </p>
      </div>
    );
  }

  return (
    <div className="empty">
      <h3>{myOnly ? "Nothing from you matches" : "Nothing matches"}</h3>
      <p className="muted">Change or clear the filters to see more.</p>
    </div>
  );
}
