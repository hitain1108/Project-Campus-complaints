import { useMemo, useState } from "react";
import useLocalStorage from "./hooks/useLocalStorage";
import Login from "./components/Login";
import ComplaintForm from "./components/ComplaintForm";
import Filters from "./components/Filters";
import ComplaintCard from "./components/ComplaintCard";
import EmptyState from "./components/EmptyState";

const defaultFilters = {
  search: "",
  category: "",
  priority: "",
  status: "",
  sort: "newest",
};

export default function App() {
  const [user, setUser] = useLocalStorage("cc_user", null);
  const [complaints, setComplaints] = useLocalStorage("cc_complaints", []);
  const [filters, setFilters] = useState(defaultFilters);
  const [myOnly, setMyOnly] = useState(false);

  const normalize = (s) => s.trim().toLowerCase();
  const isMine = (c) => user && normalize(c.studentName) === normalize(user);

  const addComplaint = (data) => {
    const complaint = {
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      ...data,
      status: "Pending",
      createdAt: new Date().toISOString(),
    };
    setComplaints((prev) => [complaint, ...prev]);
  };

  const updateStatus = (id, newStatus) => {
    setComplaints((prev) =>
      prev.map((c) => {
        if (c.id !== id) return c;
            if (c.status === "Resolved" && newStatus === "Pending") return c;
        return { ...c, status: newStatus };
      })
    );
  };

  const visible = useMemo(() => {
    const q = filters.search.trim().toLowerCase();
    const list = complaints.filter((c) => {
      if (myOnly && !isMine(c)) return false;
      if (q && !c.studentName.toLowerCase().includes(q)) return false;
      if (filters.category && c.category !== filters.category) return false;
      if (filters.priority && c.priority !== filters.priority) return false;
      if (filters.status && c.status !== filters.status) return false;
      return true;
    });
    list.sort((a, b) =>
      filters.sort === "newest"
        ? new Date(b.createdAt) - new Date(a.createdAt)
        : new Date(a.createdAt) - new Date(b.createdAt)
    );
    return list;
  }, [complaints, filters, myOnly, user]);

  const pendingCount = complaints.filter((c) => c.status === "Pending").length;
  const inProgressCount = complaints.filter((c) => c.status === "In Progress").length;
  const resolvedCount = complaints.filter((c) => c.status === "Resolved").length;

  const resetFilters = () => {
    setFilters(defaultFilters);
    setMyOnly(false);
  };

  const logout = () => {
    setUser(null);
    setMyOnly(false);
  };

  if (!user) return <Login onLogin={setUser} />;

  return (
    <div className="app">
      <header className="topbar">
        <h1>Campus Complaints</h1>
        <div className="user">
          <span>Signed in as <strong>{user}</strong></span>
          <button className="btn" onClick={logout}>Log out</button>
        </div>
      </header>

      <main className="layout">
        <aside>
          <ComplaintForm studentName={user} onSubmit={addComplaint} />
        </aside>

        <section>
          <div className="summary">
            <div>
              <span className="big">{pendingCount}</span>
              <span className="lead">pending {pendingCount === 1 ? "complaint" : "complaints"}</span>
            </div>
            <span className="item">{inProgressCount} in progress</span>
            <span className="item">{resolvedCount} resolved</span>
            <span className="item">{complaints.length} total</span>
          </div>

          <Filters
            filters={filters}
            setFilters={setFilters}
            myOnly={myOnly}
            setMyOnly={setMyOnly}
            onReset={resetFilters}
          />

          <div className="list-head">
            <h2>{myOnly ? "My complaints" : "All complaints"}</h2>
            <span>{visible.length} shown</span>
          </div>

          {visible.length === 0 ? (
            <EmptyState hasAny={complaints.length > 0} myOnly={myOnly} />
          ) : (
            <div>
              {visible.map((c) => (
                <ComplaintCard
                  key={c.id}
                  complaint={c}
                  isMine={isMine(c)}
                  onStatusChange={updateStatus}
                />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
