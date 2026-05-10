import { useState } from "react";

const leads = [
  { id: 1, nombre: "Ala Parrilla El Gallo", telefono: "+52 461 312 1145", zona: "Av Irrigación 139, López Portillo", categoria: "Pollo", rating: 4.3 },
  { id: 2, nombre: "Pollos Charly Bajío", telefono: "+52 461 380 1784", zona: "12 de Octubre 189, Zona de Oro", categoria: "Pollo", rating: 4.1 },
  { id: 3, nombre: "Rosticería México", telefono: "+52 461 612 3266", zona: "Miguel Hidalgo 215-B, Centro", categoria: "Pollo", rating: 4.0 },
  { id: 4, nombre: "Pollo Frito Charly", telefono: "+52 461 180 7757", zona: "Av El Sauz, Los Pinos II", categoria: "Pollo", rating: 4.2 },
  { id: 5, nombre: "The Cave Burger", telefono: "+52 461 267 2526", zona: "Albino García, Villas del Paraíso", categoria: "Comida Rápida", rating: 4.5 },
  { id: 6, nombre: "Tortas y Hamburguesas Otro Rollo", telefono: "+52 461 175 6731", zona: "Rosa J. de Pozos 199, Las Insurgentes", categoria: "Comida Rápida", rating: 4.3 },
  { id: 7, nombre: "Hamburguesas al Carbón Macay", telefono: "+52 461 611 3445", zona: "Guadalupe Victoria 202, Resurrección", categoria: "Comida Rápida", rating: 4.3 },
  { id: 8, nombre: "Cactus Hamburguesas", telefono: "+52 461 614 5276", zona: "Francisco Juárez 305, Barrio Santo Cristo", categoria: "Comida Rápida", rating: 4.4 },
  { id: 9, nombre: "El Hábito Burger Grill", telefono: "+52 461 159 0281", zona: "Agustín Arroyo Chagoyan 201, Alameda", categoria: "Comida Rápida", rating: 4.4 },
  { id: 10, nombre: "Restaurante Super Burrito", telefono: "+52 461 159 3894", zona: "Av. Constituyentes 867, 3 Guerras", categoria: "Comida Rápida", rating: 4.2 },
  { id: 11, nombre: "Tortas y Aguas Sabrosy", telefono: "+52 461 613 0799", zona: "Los Aztecas 517, Barrio de Santiaguito", categoria: "Snack", rating: 4.0 },
  { id: 12, nombre: "Antojitos Aldair", telefono: "+52 461 572 9482", zona: "Av las Huertas 1206, Valle de los Naranjos", categoria: "Antojitos", rating: 4.5 },
  { id: 13, nombre: "Antojitos Susy", telefono: "+52 461 615 3055", zona: "Río Lerma 132, Enrique Colunga", categoria: "Antojitos", rating: 4.3 },
  { id: 14, nombre: "Don Gus Cocina Gourmet", telefono: "+52 461 613 6777", zona: "Aguilar y Maya 99, Alameda", categoria: "Antojitos", rating: 4.6 },
];

const categorias = ["Todas", "Pollo", "Comida Rápida", "Snack", "Antojitos"];

const categoriaBadge = {
  Pollo: { bg: "#fff0f0", color: "#e03030", icon: "🍗" },
  "Comida Rápida": { bg: "#fff7e6", color: "#c97800", icon: "🍔" },
  Snack: { bg: "#f0f7ff", color: "#1a6ec7", icon: "🌭" },
  Antojitos: { bg: "#f3f0ff", color: "#7c3aed", icon: "🌮" },
};

const statusOptions = ["Sin contactar", "Contactado", "Interesado", "Cerrado", "No interesa"];
const statusColors = {
  "Sin contactar": { bg: "#f1f5f9", color: "#64748b" },
  Contactado: { bg: "#fffbeb", color: "#d97706" },
  Interesado: { bg: "#ecfdf5", color: "#059669" },
  Cerrado: { bg: "#eff6ff", color: "#2563eb" },
  "No interesa": { bg: "#fef2f2", color: "#dc2626" },
};

export default function LeadsTable() {
  const [filtro, setFiltro] = useState("Todas");
  const [busqueda, setBusqueda] = useState("");
  const [statuses, setStatuses] = useState({});
  const [notas, setNotas] = useState({});
  const [editingNota, setEditingNota] = useState(null);
  const [copied, setCopied] = useState(null);

  const leadsFiltrados = leads.filter((l) => {
    const matchCat = filtro === "Todas" || l.categoria === filtro;
    const matchBusq =
      l.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      l.zona.toLowerCase().includes(busqueda.toLowerCase());
    return matchCat && matchBusq;
  });

  const setStatus = (id, val) => setStatuses((prev) => ({ ...prev, [id]: val }));
  const setNota = (id, val) => setNotas((prev) => ({ ...prev, [id]: val }));

  const handleCopy = (id, tel) => {
    navigator.clipboard?.writeText(tel);
    setCopied(id);
    setTimeout(() => setCopied(null), 1500);
  };

  const totalContactados = Object.values(statuses).filter((s) => s && s !== "Sin contactar").length;
  const totalInteresados = Object.values(statuses).filter((s) => s === "Interesado" || s === "Cerrado").length;

  return (
    <div style={{ fontFamily: "'Syne', 'Segoe UI', sans-serif", background: "#0a0a0f", minHeight: "100vh", padding: "32px 24px", color: "#fff" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: #111; }
        ::-webkit-scrollbar-thumb { background: #d946ef; border-radius: 3px; }
        .row-hover:hover { background: #1a1a2e !important; transition: background 0.15s; }
        .filter-btn { cursor: pointer; border: none; font-family: 'Syne', sans-serif; font-size: 13px; font-weight: 600; padding: 6px 16px; border-radius: 999px; transition: all 0.15s; }
        .filter-btn:hover { transform: translateY(-1px); }
        .copy-btn { background: none; border: 1px solid #333; color: #aaa; font-size: 11px; padding: 2px 8px; border-radius: 4px; cursor: pointer; font-family: 'Syne', sans-serif; transition: all 0.15s; }
        .copy-btn:hover { border-color: #d946ef; color: #d946ef; }
        .copy-btn.ok { border-color: #10b981; color: #10b981; }
        .nota-textarea { background: #1a1a2e; border: 1px solid #333; color: #ccc; font-family: 'Syne', sans-serif; font-size: 12px; padding: 6px 8px; border-radius: 6px; width: 100%; resize: none; outline: none; }
        .nota-textarea:focus { border-color: #d946ef; }
      `}</style>

      {/* Header */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 32, flexWrap: "wrap", gap: 16 }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#d946ef", boxShadow: "0 0 12px #d946ef" }} />
            <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: 3, color: "#d946ef", textTransform: "uppercase" }}>MAGENTA Agency</span>
          </div>
          <h1 style={{ margin: 0, fontSize: 28, fontWeight: 800, letterSpacing: -0.5 }}>
            Leads — Celaya, Gto.
          </h1>
          <p style={{ margin: "4px 0 0", color: "#555", fontSize: 13 }}>
            Restaurantes pequeños · Pollos, Comida Rápida, Snack & Antojitos
          </p>
        </div>

        {/* Stats */}
        <div style={{ display: "flex", gap: 12 }}>
          {[
            { label: "Total leads", value: leads.length, color: "#d946ef" },
            { label: "Contactados", value: totalContactados, color: "#f59e0b" },
            { label: "Interesados", value: totalInteresados, color: "#10b981" },
          ].map((s) => (
            <div key={s.label} style={{ background: "#111", border: "1px solid #222", borderRadius: 12, padding: "12px 18px", textAlign: "center", minWidth: 80 }}>
              <div style={{ fontSize: 24, fontWeight: 800, color: s.color }}>{s.value}</div>
              <div style={{ fontSize: 11, color: "#555", fontWeight: 600 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap", alignItems: "center" }}>
        <input
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          placeholder="Buscar negocio o zona..."
          style={{ background: "#111", border: "1px solid #222", color: "#fff", padding: "8px 14px", borderRadius: 8, fontSize: 13, fontFamily: "inherit", width: 220, outline: "none" }}
        />
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {categorias.map((c) => (
            <button
              key={c}
              onClick={() => setFiltro(c)}
              className="filter-btn"
              style={{
                background: filtro === c ? "#d946ef" : "#111",
                color: filtro === c ? "#fff" : "#666",
                border: `1px solid ${filtro === c ? "#d946ef" : "#222"}`,
              }}
            >
              {c !== "Todas" && categoriaBadge[c]?.icon + " "}{c}
            </button>
          ))}
        </div>
        <span style={{ marginLeft: "auto", fontSize: 12, color: "#444" }}>
          {leadsFiltrados.length} de {leads.length} negocios
        </span>
      </div>

      {/* Table */}
      <div style={{ overflowX: "auto", borderRadius: 14, border: "1px solid #1a1a1a" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr style={{ background: "#0f0f1a", borderBottom: "1px solid #1e1e2e" }}>
              {["#", "Negocio", "Teléfono", "Zona", "Categoría", "Rating", "Status", "Notas"].map((h) => (
                <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontWeight: 700, fontSize: 11, letterSpacing: 1.5, color: "#444", textTransform: "uppercase", whiteSpace: "nowrap" }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {leadsFiltrados.map((lead, i) => {
              const cat = categoriaBadge[lead.categoria];
              const status = statuses[lead.id] || "Sin contactar";
              const sc = statusColors[status];
              return (
                <tr key={lead.id} className="row-hover" style={{ background: i % 2 === 0 ? "#0a0a0f" : "#0d0d14", borderBottom: "1px solid #111" }}>
                  <td style={{ padding: "12px 16px", color: "#333", fontWeight: 700, width: 36 }}>{lead.id}</td>
                  <td style={{ padding: "12px 16px", fontWeight: 700, color: "#e2e8f0", whiteSpace: "nowrap" }}>{lead.nombre}</td>
                  <td style={{ padding: "12px 16px", whiteSpace: "nowrap" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <span style={{ color: "#d946ef", fontWeight: 600 }}>{lead.telefono}</span>
                      <button
                        className={`copy-btn${copied === lead.id ? " ok" : ""}`}
                        onClick={() => handleCopy(lead.id, lead.telefono)}
                      >
                        {copied === lead.id ? "✓" : "copiar"}
                      </button>
                    </div>
                  </td>
                  <td style={{ padding: "12px 16px", color: "#555", maxWidth: 200, fontSize: 12 }}>{lead.zona}</td>
                  <td style={{ padding: "12px 16px" }}>
                    <span style={{ background: cat.bg, color: cat.color, padding: "3px 10px", borderRadius: 999, fontSize: 11, fontWeight: 700, whiteSpace: "nowrap" }}>
                      {cat.icon} {lead.categoria}
                    </span>
                  </td>
                  <td style={{ padding: "12px 16px", whiteSpace: "nowrap" }}>
                    <span style={{ color: "#f59e0b", fontWeight: 700 }}>{"★".repeat(Math.round(lead.rating))}</span>
                    <span style={{ color: "#333", marginLeft: 4, fontSize: 12 }}>{lead.rating}</span>
                  </td>
                  <td style={{ padding: "12px 16px" }}>
                    <select
                      value={status}
                      onChange={(e) => setStatus(lead.id, e.target.value)}
                      style={{ background: sc.bg, color: sc.color, border: "none", borderRadius: 6, padding: "4px 8px", fontFamily: "inherit", fontSize: 12, fontWeight: 700, cursor: "pointer" }}
                    >
                      {statusOptions.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                  <td style={{ padding: "12px 16px", minWidth: 160 }}>
                    {editingNota === lead.id ? (
                      <textarea
                        className="nota-textarea"
                        rows={2}
                        value={notas[lead.id] || ""}
                        onChange={(e) => setNota(lead.id, e.target.value)}
                        onBlur={() => setEditingNota(null)}
                        autoFocus
                      />
                    ) : (
                      <div
                        onClick={() => setEditingNota(lead.id)}
                        style={{ color: notas[lead.id] ? "#aaa" : "#2a2a3a", fontSize: 12, cursor: "pointer", minHeight: 24, padding: "2px 0" }}
                      >
                        {notas[lead.id] || <span style={{ fontStyle: "italic" }}>+ agregar nota</span>}
                      </div>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: 16, fontSize: 11, color: "#222", textAlign: "right" }}>
        MAGENTA © 2026 · Prospección Celaya, Gto.
      </div>
    </div>
  );
}
