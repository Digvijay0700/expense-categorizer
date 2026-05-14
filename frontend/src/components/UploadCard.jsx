import { useState, useRef } from "react";
import { uploadReceipt } from "../api.js";

export default function UploadCard({ onUploaded }) {
  const [dragging, setDragging] = useState(false);
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState(null);
  const [preview,  setPreview]  = useState(null);
  const [result,   setResult]   = useState(null);
  const inputRef = useRef();

  const handleFile = async (file) => {
    if (!file) return;
    setError(null); setResult(null);
    setPreview(URL.createObjectURL(file));
    setLoading(true);
    try {
      const data = await uploadReceipt(file);
      setResult(data.expense);
      onUploaded(data.expense);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const onDrop = (e) => { e.preventDefault(); setDragging(false); handleFile(e.dataTransfer.files[0]); };

  return (
    <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
      <div
        onClick={() => inputRef.current.click()}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        style={{
          border: `1.5px dashed ${dragging ? "#378ADD" : "#ccc"}`,
          borderRadius:12, padding:"36px 24px", textAlign:"center", cursor:"pointer",
          background: dragging ? "#f0f7ff" : "#fafafa", transition:"all 0.15s",
        }}>
        <div style={{ fontSize:32, marginBottom:8 }}>📄</div>
        <p style={{ margin:0, color:"#666", fontSize:14 }}>Drag & drop a receipt image, or click to browse</p>
        <p style={{ margin:"4px 0 0", color:"#aaa", fontSize:12 }}>PNG · JPG · WEBP — max 10 MB</p>
        <input ref={inputRef} type="file" accept="image/*" style={{ display:"none" }}
          onChange={(e) => handleFile(e.target.files[0])} />
      </div>

      {loading && <div style={{ textAlign:"center", color:"#888", fontSize:14 }}>Running OCR...</div>}

      {error && (
        <div style={{ background:"#fff0f0", color:"#c0392b", borderRadius:8, padding:"10px 14px", fontSize:13 }}>
          {error}
        </div>
      )}

      {result && !loading && (
        <div style={{ background:"#f0fff4", border:"1px solid #a8e6c1", borderRadius:10, padding:"14px 16px" }}>
          <p style={{ margin:"0 0 8px", fontWeight:500, fontSize:14, color:"#1a7a4a" }}>Saved successfully</p>
          <table style={{ width:"100%", fontSize:13, borderCollapse:"collapse" }}>
            {[["Merchant", result.merchant],
              ["Amount",   result.amount != null ? `₹${result.amount.toFixed(2)}` : "—"],
              ["Date",     result.date || "—"],
              ["Category", result.category]
            ].map(([k, v]) => (
              <tr key={k}>
                <td style={{ color:"#666", paddingBottom:4, width:80 }}>{k}</td>
                <td style={{ fontWeight:500 }}>{v}</td>
              </tr>
            ))}
          </table>
        </div>
      )}

      {preview && (
        <img src={preview} alt="receipt preview"
          style={{ width:"100%", maxHeight:200, objectFit:"contain", borderRadius:8, border:"1px solid #eee" }} />
      )}
    </div>
  );
}
