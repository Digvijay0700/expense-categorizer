import { useState } from "react";
import { updateCategory, deleteExpense } from "../api.js";

const CATEGORIES = ["Food","Travel","Groceries","Shopping","Entertainment","Utilities","Health","Other"];
const COLORS = { Food:"#1D9E75", Travel:"#378ADD", Groceries:"#639922", Shopping:"#7F77DD",
  Entertainment:"#D4537E", Utilities:"#BA7517", Health:"#D85A30", Other:"#888780" };

export default function ExpenseTable({ expenses, onChanged }) {
  const [editing, setEditing] = useState(null);

  const handleCategoryChange = async (id, category) => {
    try { await updateCategory(id, category); setEditing(null); onChanged(); }
    catch (e) { alert(e.message); }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this expense?")) return;
    try { await deleteExpense(id); onChanged(); }
    catch (e) { alert(e.message); }
  };

  if (!expenses.length)
    return <div style={{ textAlign:"center", padding:"40px 0", color:"#aaa", fontSize:14 }}>No expenses yet — upload a receipt to get started.</div>;

  return (
    <div style={{ overflowX:"auto" }}>
      <table style={{ width:"100%", borderCollapse:"collapse", fontSize:13 }}>
        <thead>
          <tr style={{ borderBottom:"1px solid #eee" }}>
            {["Merchant","Amount","Date","Category",""].map(h => (
              <th key={h} style={{ textAlign:"left", padding:"8px 10px", color:"#888", fontWeight:500 }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {[...expenses].reverse().map(exp => (
            <tr key={exp.id} style={{ borderBottom:"1px solid #f5f5f5" }}>
              <td style={{ padding:"10px", fontWeight:500 }}>{exp.merchant}</td>
              <td style={{ padding:"10px" }}>{exp.amount != null ? `₹${Number(exp.amount).toFixed(2)}` : "—"}</td>
              <td style={{ padding:"10px", color:"#888" }}>{exp.date || "—"}</td>
              <td style={{ padding:"10px" }}>
                {editing === exp.id ? (
                  <select autoFocus defaultValue={exp.category}
                    onChange={e => handleCategoryChange(exp.id, e.target.value)}
                    onBlur={() => setEditing(null)} style={{ fontSize:12 }}>
                    {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                  </select>
                ) : (
                  <span onClick={() => setEditing(exp.id)} title="Click to re-categorize"
                    style={{ display:"inline-block", padding:"2px 10px", borderRadius:20,
                      fontSize:11, fontWeight:500, cursor:"pointer", color:"#fff",
                      background: COLORS[exp.category] || "#888" }}>
                    {exp.category}
                  </span>
                )}
              </td>
              <td style={{ padding:"10px", textAlign:"right" }}>
                <button onClick={() => handleDelete(exp.id)}
                  style={{ background:"none", border:"none", cursor:"pointer", color:"#ccc", fontSize:16 }}>✕</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
