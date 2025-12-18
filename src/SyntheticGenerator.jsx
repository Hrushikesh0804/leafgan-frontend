import { useState } from "react";

const API_BASE = "https://christiane-unappropriated-thanh.ngrok-free.dev";

export default function SyntheticGenerator() {
  const [dataset, setDataset] = useState(null);
  const [checkpoint, setCheckpoint] = useState(null);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!dataset || !checkpoint) {
      alert("Upload both ZIP files");
      return;
    }

    try {
      setLoading(true);
      setStatus("Generating synthetic dataset...");

      const formData = new FormData();
      formData.append("dataset", dataset);
      formData.append("checkpoint", checkpoint);

      const res = await fetch(`${API_BASE}/generate`, {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Server error");

      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = "synthetic_dataset.zip";
      a.click();
      window.URL.revokeObjectURL(url);

      setStatus("✅ Synthetic dataset downloaded!");
    } catch (err) {
      console.error(err);
      setStatus("❌ Failed to generate dataset");
    } finally {
      setLoading(false);
    }
  };

  return (
    // ✅ ONLY CHANGE: apply page CSS here
    <div style={styles.page}>
      <div style={styles.card}>
        <h2>🍃 LeafGAN Synthetic Generator</h2>
      <h4> Upload Masked Dataset</h4>
        <input
          type="file"
          accept=".zip"
          onChange={(e) => setDataset(e.target.files[0])}
        />
        <h4> Upload LeafGan_CheckPoints</h4>
        <input
          type="file"
          accept=".zip"
          onChange={(e) => setCheckpoint(e.target.files[0])}
        />

        <button onClick={handleSubmit} disabled={loading}>
          {loading ? "Processing..." : "Generate Synthetic Dataset"}
        </button>

        <p>{status}</p>
      </div>
    </div>
  );
}

// ✅ CSS ADDED (as requested)
const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "32px 16px",
  },

  card: {
    width: 420,
    padding: 30,
    background: "#fff",
    borderRadius: 12,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },

  next: {
    marginTop: 15,
    width: "100%",
    padding: 10,
    background: "green",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
};
