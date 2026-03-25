import { useState, useEffect } from "react";

const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbywmh4trndvZQwW9kHL8CsEAH0uFMNon--uQX28yFdeCIXhF0hx8bIkEe-EhoB8YmyK/exec";
const GOOGLE_MAPS_URL = "https://maps.app.goo.gl/EtBLUA67h6qqpjQ29";

const S = {
  root: { backgroundColor: "#080d1a", minHeight: "100vh", maxWidth: "430px", margin: "0 auto", fontFamily: "'Instrument Sans', sans-serif", color: "#eef2ff", overflowX: "hidden" },
  nav: { padding: "16px 20px", display: "flex", justifyContent: "space-between", alignItems: "center", position: "sticky", top: 0, background: "rgba(8,13,26,0.93)", backdropFilter: "blur(16px)", zIndex: 50, borderBottom: "1px solid rgba(59,130,246,0.15)" },
  logo: { fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "18px", letterSpacing: "-0.5px", color: "#eef2ff" },
  logoSpan: { color: "#60a5fa" },
  liveBadge: { display: "flex", alignItems: "center", gap: "5px", background: "rgba(0,200,150,0.1)", border: "1px solid rgba(0,200,150,0.3)", color: "#00c896", padding: "4px 10px", borderRadius: "20px", fontSize: "10px", fontWeight: 600, letterSpacing: "1px" },
  pulseDot: { width: "6px", height: "6px", borderRadius: "50%", background: "#00c896" },
  main: { padding: "20px 16px 80px" },
  drCard: { background: "linear-gradient(135deg, #0d1829 0%, #111e3a 100%)", borderRadius: "24px", padding: "20px", border: "1px solid rgba(59,130,246,0.2)", marginBottom: "20px" },
  drTop: { display: "flex", alignItems: "center", gap: "14px", marginBottom: "14px" },
  drAvatar: { width: "64px", height: "64px", borderRadius: "18px", background: "linear-gradient(135deg, #1d4ed8, #3b82f6)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Syne', sans-serif", fontSize: "22px", fontWeight: 800, color: "white", flexShrink: 0 },
  drName: { fontFamily: "'Syne', sans-serif", fontSize: "18px", fontWeight: 700, lineHeight: 1.2, marginBottom: "4px" },
  drSpec: { fontSize: "11px", color: "#60a5fa", fontWeight: 600, letterSpacing: "0.5px" },
  drQuals: { display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "14px" },
  qualTag: { background: "rgba(59,130,246,0.12)", border: "1px solid rgba(59,130,246,0.25)", color: "#93c5fd", padding: "4px 10px", borderRadius: "8px", fontSize: "10px", fontWeight: 500 },
  feeRow: { display: "flex", alignItems: "center", justifyContent: "space-between", background: "rgba(0,0,0,0.25)", borderRadius: "14px", padding: "12px 14px" },
  feeOnline: { fontFamily: "'Syne', sans-serif", fontSize: "22px", fontWeight: 800, color: "#00c896" },
  secLabel: { fontSize: "10px", fontWeight: 700, color: "#6b7280", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "10px" },
  dateScroll: { display: "flex", gap: "8px", overflowX: "auto", marginBottom: "20px", paddingBottom: "4px" },
  dateItem: { flexShrink: 0, width: "56px", padding: "12px 0", textAlign: "center", borderRadius: "16px", cursor: "pointer", background: "#0d1829" },
  dateItemSelected: { background: "#1d4ed8", boxShadow: "0 4px 20px rgba(59,130,246,0.35)" },
  dateNum: { fontFamily: "'Syne', sans-serif", fontSize: "20px", fontWeight: 800 },
  formCard: { background: "#0d1829", borderRadius: "24px", padding: "20px", border: "1px solid rgba(59,130,246,0.15)" },
  input: { width: "100%", background: "#080d1a", border: "1.5px solid rgba(59,130,246,0.2)", borderRadius: "14px", padding: "13px 14px", fontSize: "15px", color: "#eef2ff", outline: "none", boxSizing: "border-box", marginBottom: "12px" },
  payBtn: { width: "100%", background: "linear-gradient(135deg, #1d4ed8 0%, #3b82f6 100%)", color: "white", border: "none", borderRadius: "18px", padding: "17px", fontFamily: "'Syne', sans-serif", fontSize: "15px", fontWeight: 700, cursor: "pointer" },
  mapLink: { display: "flex", alignItems: "center", justifyContent: "space-between", background: "#0d1829", border: "1px solid rgba(59,130,246,0.15)", borderRadius: "20px", padding: "16px", textDecoration: "none", color: "#eef2ff", marginTop: "20px" },
  overlay: { position: "fixed", inset: 0, background: "rgba(8,13,26,0.98)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", zIndex: 100 },
  successScreen: { position: "fixed", inset: 0, background: "#00c896", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", zIndex: 200, padding: "20px" },
  tokenCard: { width: "90%", background: "white", borderRadius: "30px", padding: "30px", textAlign: "center", color: "#080d1a", boxShadow: "0 20px 40px rgba(0,0,0,0.2)" },
  tokenNum: { fontSize: "80px", fontWeight: "900", color: "#00c896", margin: "10px 0" }
};

export default function App() {
  const [dates, setDates] = useState([]);
  const [selectedDate, setSelectedDate] = useState("");
  const [form, setForm] = useState({ name: "", age: "", phone: "", gender: "Male" });
  const [status, setStatus] = useState("idle");
  const [token, setToken] = useState("...");

  useEffect(() => {
    const d = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      d.push({ full: date.toLocaleDateString("en-IN"), day: date.toLocaleDateString("en-US", { weekday: 'short' }).toUpperCase(), num: date.getDate() });
    }
    setDates(d);
    setSelectedDate(d[0].full);
  }, []);

  const handleBooking = async () => {
    if (!form.name || !form.phone) return alert("Fill Name & Phone");
    setStatus("processing");

    const payload = { ...form, date: selectedDate, payment_id: "DEMO_" + Date.now(), status: "Confirmed" };

    try {
      const response = await fetch(APPS_SCRIPT_URL, {
        method: "POST",
        body: JSON.stringify(payload),
      });
      const resData = await response.json();
      setToken(resData.token || "1"); 
    } catch (e) {
      setToken(Math.floor(Math.random() * 10) + 1); // Fallback for Demo
    }
    
    setTimeout(() => setStatus("success"), 1500);
  };

  if (status === "processing") return (
    <div style={S.overlay}>
      <div style={{ width: "50px", height: "50px", border: "4px solid #3b82f6", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 1s linear infinite" }} />
      <h2 style={{ marginTop: "20px", fontFamily: "Syne" }}>Processing Payment...</h2>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );

  if (status === "success") return (
    <div style={S.successScreen}>
      <div style={{ fontSize: "60px", marginBottom: "20px" }}>✅</div>
      <h1 style={{ fontFamily: "Syne", fontWeight: 800 }}>PAYMENT SUCCESSFUL</h1>
      <p style={{ marginBottom: "30px", opacity: 0.9 }}>Booking for Dr. Abhinav Singh</p>
      
      <div style={S.tokenCard}>
        <div style={{ fontSize: "12px", fontWeight: 800, color: "#6b7280", letterSpacing: "2px" }}>TOKEN NUMBER</div>
        <div style={S.tokenNum}>{token}</div>
        <div style={{ borderTop: "1px dashed #ddd", paddingTop: "20px", textAlign: "left" }}>
          <p><strong>Patient:</strong> {form.name}</p>
          <p><strong>Date:</strong> {selectedDate}</p>
        </div>
      </div>
      <button style={{ marginTop: "40px", background: "rgba(255,255,255,0.2)", border: "1px solid white", color: "white", padding: "15px 40px", borderRadius: "15px", fontWeight: "bold" }} onClick={() => setStatus("idle")}>DONE</button>
    </div>
  );

  return (
    <div style={S.root}>
      <nav style={S.nav}>
        <div style={S.logo}>Singrauli<span style={S.logoSpan}>Health</span></div>
        <div style={S.liveBadge}><div style={S.pulseDot} /> LIVE</div>
      </nav>

      <div style={S.main}>
        <div style={S.drCard}>
          <div style={S.drTop}>
            <div style={S.drAvatar}>AS</div>
            <div>
              <div style={S.drName}>Dr. Abhinav Singh</div>
              <div style={S.drSpec}>Consultant Physician</div>
            </div>
          </div>
          <div style={S.drQuals}><span style={S.qualTag}>MBBS, MD</span><span style={S.qualTag}>Gold Medalist</span></div>
          <div style={S.feeRow}><span>Booking Fee</span><span style={S.feeOnline}>₹50</span></div>
        </div>

        <div style={S.secLabel}>Select Date</div>
        <div style={S.dateScroll}>
          {dates.map((d, i) => (
            <div key={i} style={{ ...S.dateItem, ...(selectedDate === d.full ? S.dateItemSelected : {}) }} onClick={() => setSelectedDate(d.full)}>
              <div style={{ fontSize: "9px", opacity: 0.6 }}>{d.day}</div>
              <div style={S.dateNum}>{d.num}</div>
            </div>
          ))}
        </div>

        <div style={S.secLabel}>Patient Details</div>
        <div style={S.formCard}>
          <input style={S.input} placeholder="Full Name" onChange={e => setForm({ ...form, name: e.target.value })} />
          <div style={{ display: "flex", gap: "10px" }}>
            <input style={{ ...S.input, flex: 1 }} type="number" placeholder="Age" onChange={e => setForm({ ...form, age: e.target.value })} />
            <select style={{ ...S.input, flex: 1 }} onChange={e => setForm({ ...form, gender: e.target.value })}>
              <option>Male</option><option>Female</option>
            </select>
          </div>
          <input style={S.input} type="tel" placeholder="Mobile Number" maxLength={10} onChange={e => setForm({ ...form, phone: e.target.value })} />
          <button style={S.payBtn} onClick={handleBooking}>PAY ₹50 & GET TOKEN</button>
        </div>

        <a style={S.mapLink} href={GOOGLE_MAPS_URL} target="_blank" rel="noreferrer">
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <span>📍</span>
            <div><div style={S.mapLabel}>Clinic Location</div><div style={S.mapName}>Waidhan, Singrauli</div></div>
          </div>
          <div style={{ color: "#60a5fa", fontWeight: "bold" }}>NAVIGATE →</div>
        </a>
      </div>
    </div>
  );
}
