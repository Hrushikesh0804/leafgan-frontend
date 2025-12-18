import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const BACKEND_URL = "https://christiane-unappropriated-thanh.ngrok-free.dev";

export default function LeafGANTrainer() {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ✅ User guidance validation
    if (!file) {
      setStatus("❌ Please upload masked_rgb_dataset.zip generated from LFLSeg & Masking step.");
      return;
    }

    try {
      setLoading(true);
      setStatus("🚀 LeafGAN training started (minimal epochs for quick synthesis)…");

      const formData = new FormData();
      formData.append("dataset", file);

      const res = await fetch(`${BACKEND_URL}/train-gan`, {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Training failed");

      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = "leafgan_checkpoints.zip";
      a.click();
      window.URL.revokeObjectURL(url);

      // ✅ Inform user about output path & epochs
      setStatus(
        "✅ Training completed using minimal epochs.\n" +
        "📁 Output: LeafGAN checkpoint files generated.\n" +
        "➡️ Proceed to Synthetic Data generation."
      );
    } catch (err) {
      console.error(err);
      setStatus("❌ Error during GAN training. Please retry.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2>🌿 LeafGAN - GAN Training</h2>

        {/* 🔍 PIPELINE EXPLANATION */}
        <p style={{ fontSize: 14, color: "#444", textAlign: "center" }}>
          This step trains <strong>LeafGAN</strong> using a <strong>masked RGB dataset</strong>.
          Training runs with a <strong>minimal number of epochs</strong> to quickly
          generate a valid GAN model for synthetic leaf image generation.
        </p>

        {/* 📦 DATA REQUIREMENT */}
        <p style={{ fontSize: 13, color: "#666", marginTop: 8 }}>
          📌 Required input: <strong>masked_rgb_dataset.zip</strong><br />
          (Generated from LFLSeg segmentation & masking pipeline)
        </p>

        <form onSubmit={handleSubmit} style={{ width: "100%", marginTop: 15 }}>
          <input
            type="file"
            accept=".zip"
            onChange={(e) => setFile(e.target.files[0])}
            style={{ marginBottom: 10 }}
          />

          <button disabled={loading} style={{ width: "100%" }}>
            {loading ? "Training LeafGAN…" : "Train GAN & Download Checkpoints"}
          </button>
        </form>

        {/* 📢 STATUS / OUTPUT INFO */}
        {status && (
          <p style={{ whiteSpace: "pre-line", fontSize: 13, marginTop: 12 }}>
            {status}
          </p>
        )}

        {/* ✅ NEXT STEP */}
        <button
          style={styles.next}
          onClick={() => navigate("/synthetic")}
          disabled={loading}
        >
          Next → Synthetic Data Generation
        </button>
      </div>
    </div>
  );
}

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
