import { useState } from "react";
import { api } from "../lib/api";

export default function UploadCard() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function upload() {
    if (!file) {
      setMessage("❌ Please select a file");
      return;
    }

    setLoading(true);
    setMessage("Uploading...");

    const form = new FormData();
    form.append("file", file);

    try {
      const res = await api.post("/upload", form, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setMessage(`✅ Uploaded successfully: ${res.data.file_id}`);
    } catch (err: any) {
      console.error(err);
      setMessage("❌ Upload failed. Is backend running?");
    } finally {
      setLoading(false); // ← THIS WAS MISSING BEFORE
    }
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <input
        type="file"
        onChange={(e) => setFile(e.target.files?.[0] || null)}
      />

      <button
        onClick={upload}
        disabled={loading}
        style={{
          padding: "10px",
          background: "#2563eb",
          color: "white",
          borderRadius: "8px",
          border: "none",
          cursor: loading ? "not-allowed" : "pointer",
        }}
      >
        {loading ? "Uploading..." : "Upload"}
      </button>

      {message && <span>{message}</span>}
    </div>
  );
}
