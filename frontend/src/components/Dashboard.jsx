import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const COLORS = ["#1D9E75","#378ADD","#639922","#7F77DD","#D4537E","#BA7517","#D85A30","#888780"];

export default function Dashboard({ summary }) {
  if (!summary || !Object.keys(summary.by_category || {}).length)
    return <div style={{ textAlign:"center", padding:"40px 0", color:"#aaa", fontSize:14 }}>Charts appear once you have expenses with amounts.</div>;

  const data = Object.entries(summary.by_category).map(([name, value]) => ({ name, value }));

  return (
    <div style={{ display:"flex", flexDirection:"column", gap:24 }}>
      <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
        {[["Total spend",      `₹${summary.total_spend.toLocaleString("en-IN")}`],
          ["Categories",       Object.keys(summary.by_category).length],
          ["Biggest category", summary.biggest_category || "—"],
          ["Biggest amount",   summary.biggest_amount ? `₹${summary.biggest_amount.toLocaleString("en-IN")}` : "—"],
        ].map(([label, value]) => (
          <div key={label} style={{ flex:"1 1 120px", background:"#f8f8f8", borderRadius:8, padding:"12px 14px" }}>
            <div style={{ fontSize:11, color:"#aaa", marginBottom:4 }}>{label}</div>
            <div style={{ fontSize:20, fontWeight:500 }}>{value}</div>
          </div>
        ))}
      </div>

      <div>
        <p style={{ margin:"0 0 8px", fontSize:13, color:"#888" }}>Spend by category</p>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={data} margin={{ top:4, right:8, left:0, bottom:4 }}>
            <XAxis dataKey="name" tick={{ fontSize:11, fill:"#888" }} />
            <YAxis tick={{ fontSize:11, fill:"#888" }} tickFormatter={v => `₹${v}`} />
            <Tooltip formatter={v => [`₹${v.toLocaleString("en-IN")}`, "Amount"]} />
            <Bar dataKey="value" radius={[4,4,0,0]}>
              {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div>
        <p style={{ margin:"0 0 8px", fontSize:13, color:"#888" }}>Distribution</p>
        <div style={{ display:"flex", alignItems:"center", gap:24, flexWrap:"wrap" }}>
          <ResponsiveContainer width={180} height={180}>
            <PieChart>
              <Pie data={data} dataKey="value" cx="50%" cy="50%" outerRadius={80} strokeWidth={0.5}>
                {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip formatter={v => [`₹${v.toLocaleString("en-IN")}`, "Amount"]} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
            {data.map((d, i) => (
              <div key={d.name} style={{ display:"flex", alignItems:"center", gap:8, fontSize:12 }}>
                <span style={{ width:10, height:10, borderRadius:2, background:COLORS[i%COLORS.length], display:"inline-block" }} />
                <span style={{ color:"#888" }}>{d.name}</span>
                <span style={{ fontWeight:500, marginLeft:"auto" }}>₹{d.value.toLocaleString("en-IN")}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
