import { useState, useEffect, useCallback } from "react";
import { fetchExpenses, fetchSummary } from "./api.js";
import UploadCard   from "./components/UploadCard";
import ExpenseTable from "./components/ExpenseTable";
import Dashboard    from "./components/Dashboard";

const TABS = ["Upload", "Expenses", "Dashboard"];

export default function App() {
  const [tab,      setTab]      = useState("Upload");
  const [expenses, setExpenses] = useState([]);
  const [summary,  setSummary]  = useState(null);
  const [loadErr,  setLoadErr]  = useState(null);

  const reload = useCallback(async () => {
    setLoadErr(null);
    try {
      const [exps, sum] = await Promise.all([fetchExpenses(), fetchSummary()]);
      setExpenses(exps);
      setSummary(sum);
    } catch (e) {
      setLoadErr("Cannot reach backend — is Flask running on port 8000?");
    }
  }, []);

  useEffect(() => { reload(); }, [reload]);

  const handleUploaded = () => { reload(); setTab("Expenses"); };

  return (
    <div style={{ maxWidth: 720, margin: "0 auto", padding: "24px 16px", fontFamily: "sans-serif" }}>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ margin: 0, fontSize: 22, fontWeight: 500 }}>Expense Categorizer</h1>
        <p style={{ margin: "4px 0 0", fontSize: 13, color: "#888" }}>
          Upload receipts — OCR extracts and auto-categorizes everything
        </p>
      </div>

      {loadErr && (
        <div style={{ background:"#fff3cd", border:"1px solid #ffc107", borderRadius:8,
          padding:"10px 14px", fontSize:13, marginBottom:16, color:"#856404" }}>
          ⚠ {loadErr}
        </div>
      )}

      <div style={{ display:"flex", gap:4, marginBottom:20, borderBottom:"1px solid #e0e0e0" }}>
        {TABS.map(t => (
          <button key={t} onClick={() => { setTab(t); reload(); }} style={{
            background:"none", border:"none", cursor:"pointer", padding:"8px 16px", fontSize:14,
            color: tab===t ? "#111" : "#888",
            borderBottom: tab===t ? "2px solid #111" : "2px solid transparent",
            fontWeight: tab===t ? 500 : 400,
          }}>
            {t}
            {t==="Expenses" && expenses.length>0 && (
              <span style={{ marginLeft:6, fontSize:11, background:"#eee", borderRadius:10, padding:"1px 7px" }}>
                {expenses.length}
              </span>
            )}
          </button>
        ))}
      </div>

      {tab==="Upload"    && <UploadCard onUploaded={handleUploaded} />}
      {tab==="Expenses"  && <ExpenseTable expenses={expenses} onChanged={reload} />}
      {tab==="Dashboard" && <Dashboard summary={summary} />}
    </div>
  );
}
