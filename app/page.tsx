"use client";

import { useState, useMemo } from "react";
import { ATTORNEYS, PRACTICE_AREAS, FIRMS, Attorney } from "./data";
import { Sidebar } from "./components/Sidebar";
import { Topbar } from "./components/Topbar";
import { StatsBar } from "./components/StatsBar";
import { AttorneyModal } from "./components/AttorneyModal";

const STATUS_MAP: Record<string, [string, string]> = {
  move: ["🔄 Moved", "b-move"],
  new: ["🟢 New", "b-new"],
  dept: ["🔴 Left", "b-dept"],
  stable: ["— Stable", "b-stable"],
};

export default function Home() {
  const [query, setQuery] = useState("");
  const [paFilter, setPaFilter] = useState("");
  const [mvFilter, setMvFilter] = useState("");
  const [enFilter, setEnFilter] = useState("");
  const [firmFilter, setFirmFilter] = useState("");
  const [selected, setSelected] = useState<Attorney | null>(null);

  const filtered = useMemo(() => {
    return ATTORNEYS.filter((a) => {
      if (query) {
        const q = query.toLowerCase();
        const searchable = `${a.name} ${a.firm} ${a.practiceArea} ${a.bio} ${a.title} ${a.prevFirm || ""} ${a.education} ${a.barAdmission}`.toLowerCase();
        if (!searchable.includes(q)) return false;
      }
      if (paFilter && a.practiceArea !== paFilter) return false;
      if (mvFilter && a.status !== mvFilter) return false;
      if (enFilter === "yes" && !a.enriched) return false;
      if (enFilter === "no" && a.enriched) return false;
      if (firmFilter && a.firm !== firmFilter && a.prevFirm !== firmFilter) return false;
      return true;
    });
  }, [query, paFilter, mvFilter, enFilter, firmFilter]);

  const exportCSV = () => {
    const headers = "Name,Firm,Practice Area,Title,Status,Email,Phone\n";
    const rows = filtered.map((a) =>
      `"${a.name}","${a.firm}","${a.practiceArea}","${a.title}","${a.status}","${a.email || ""}","${a.phone || ""}"`
    ).join("\n");
    const blob = new Blob([headers + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "attorney_export.csv";
    link.click();
  };

  const exportJSON = () => {
    const blob = new Blob([JSON.stringify(filtered, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "attorney_export.json";
    link.click();
  };

  return (
    <>
      <div className="bg-grid" />
      <div className="bg-glow" />
      <div className="layout">
        <Sidebar />
        <div className="main-area">
          <Topbar />
          <StatsBar />
          <div className="content-scroll">
            <div className="container">
              <div className="controls">
                <input
                  className="search-box"
                  placeholder="🔍 Search attorneys, bios, firms, education..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                <select className="filter-select" value={paFilter} onChange={(e) => setPaFilter(e.target.value)}>
                  <option value="">All Practice Areas</option>
                  {PRACTICE_AREAS.map((p) => <option key={p}>{p}</option>)}
                </select>
                <select className="filter-select" value={mvFilter} onChange={(e) => setMvFilter(e.target.value)}>
                  <option value="">All Statuses</option>
                  <option value="move">🔄 Lateral Moves</option>
                  <option value="new">🟢 New Hires</option>
                  <option value="dept">🔴 Departures</option>
                  <option value="stable">— Stable</option>
                </select>
                <select className="filter-select" value={enFilter} onChange={(e) => setEnFilter(e.target.value)}>
                  <option value="">All Enrichment</option>
                  <option value="yes">✅ Enriched</option>
                  <option value="no">⏳ Pending</option>
                </select>
                <select className="filter-select" value={firmFilter} onChange={(e) => setFirmFilter(e.target.value)}>
                  <option value="">All Firms</option>
                  {FIRMS.map((f) => <option key={f}>{f}</option>)}
                </select>
                <button className="export-btn" onClick={exportCSV}>↓ CSV</button>
                <button className="export-btn" onClick={exportJSON}>↓ JSON</button>
              </div>

              <div className="tbl-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Title</th>
                      <th>Firm</th>
                      <th>Practice Area</th>
                      <th>Status</th>
                      <th>Movement</th>
                      <th>Enrichment</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((a) => {
                      const [sl, sc] = STATUS_MAP[a.status];
                      let moveDetail = "—";
                      if (a.status === "move") moveDetail = `${a.prevFirm} -> ${a.firm}`;
                      else if (a.status === "dept") moveDetail = `Left ${a.prevFirm}`;
                      else if (a.status === "new") moveDetail = `Joined ${a.firm}`;

                      return (
                        <tr key={a.id} onClick={() => setSelected(a)}>
                          <td className="name-cell">{a.name}</td>
                          <td className="title-cell">{a.title}</td>
                          <td className="firm-cell">{a.firm}</td>
                          <td><span className="pa-tag">{a.practiceArea}</span></td>
                          <td><span className={`badge ${sc}`}>{sl}</span></td>
                          <td><span className="move-detail">{moveDetail}</span></td>
                          <td><span className={`badge ${a.enriched ? "b-enriched" : "b-pending"}`}>{a.enriched ? "✅ Email + Phone" : "⏳ Pending"}</span></td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
                <div className="tbl-footer">
                  <span>Showing {filtered.length} of {ATTORNEYS.length} attorneys</span>
                  <span>{ATTORNEYS.filter((a) => a.status !== "stable").length} movement signals this month</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {selected && <AttorneyModal attorney={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
