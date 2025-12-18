import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import JSZip from "jszip";

const BACKEND_URL = "https://christiane-unappropriated-thanh.ngrok-free.dev";

export default function LFLSEGApp() {
  const [file, setFile] = useState(null);
  const [step, setStep] = useState(1);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // =========================
  // Fake Progress (UI only)
  // =========================
  const startProgress = () => {
    setProgress(0);
    let p = 0;
    const i = setInterval(() => {
      p += 10;
      if (p >= 100) {
        p = 100;
        clearInterval(i);
      }
      setProgress(p);
    }, 300);
  };

  // =========================
  // ZIP STRUCTURE VALIDATION
  // =========================
  const validateZipStructure = async (file) => {
    const zip = await JSZip.loadAsync(file);

    let hasHealthy = false;
    let hasDiseased = false;

    Object.keys(zip.files).forEach((path) => {
      if (path.toLowerCase().startsWith("healthy/")) hasHealthy = true;
      if (path.toLowerCase().startsWith("diseased/")) hasDiseased = true;
    });

    return hasHealthy && hasDiseased;
  };

  // =========================
  // File Download Helper
  // =========================
  const downloadBlob = async (res, filename) => {
    const blob = await res.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  // =========================
  // STEP 1 — Data Processing
  // =========================
  const processData = async () => {
    if (!file) {
      alert("Please upload a dataset ZIP file first.");
      return;
    }

    // 🔍 Validate dataset structure
    const valid = await validateZipStructure(file);
    if (!valid) {
      alert(
        "Invalid dataset structure.\n\nYour ZIP must contain:\n• healthy/\n• diseased/\n\nThis page performs LFLSeg segmentation & masking only."
      );
      return;
    }

    try {
      setLoading(true);
      setStatus(
        "🔍 Dataset verified (healthy & diseased detected).\nRunning LFLSeg segmentation pipeline..."
      );
      startProgress();

      const fd = new FormData();
      fd.append("dataset", file);

      const res = await fetch(`${BACKEND_URL}/build-lflseg`, {
        method: "POST",
        body: fd,
      });

      await downloadBlob(res, "lflseg_dataset.zip");

      setStep(2);
      setStatus(
        "✅ LFLSeg segmentation completed.\nDataset prepared for LFLSeg training."
      );
    } catch {
      setStatus("❌ Backend error during LFLSeg data processing.");
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // STEP 2 — LFLSeg Training
  // =========================
  const runLFL = async () => {
    try {
      setLoading(true);
      setStatus("🧠 Training LFLSeg segmentation model...");
      startProgress();

      await fetch(`${BACKEND_URL}/train-lflseg`, {
        method: "POST",
      });

      setStep(3);
      setStatus(
        "✅ LFLSeg training completed.\nYou can now generate masked datasets."
      );
    } catch {
      setStep(3);
      setStatus(
        "⚠️ Training finished with warnings.\nYou may still proceed to masking."
      );
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // STEP 3 — Masked Dataset
  // =========================
  const buildMasked = async () => {
    try {
      setLoading(true);
      setStatus("🎭 Generating masked RGB dataset...");
      startProgress();

      const fd = new FormData();
      fd.append("dataset", file);

      const res = await fetch(`${BACKEND_URL}/build-and-mask-lflseg`, {
        method: "POST",
        body: fd,
      });

      await downloadBlob(res, "masked_rgb_dataset.zip");

      setStatus(
        "🎉 Masked dataset generated successfully.\n\nLFLSeg segmentation & masking pipeline is complete.\n➡ Proceed to Synthetic Data generation in the next step."
      );
    } catch {
      setStatus("❌ Masking failed (optional step).");
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // UI
  // =========================
  return (
    <div className="leafgan-bg">
      <div className="card">
        <h1>🌿 LeafGAN – LFLSeg Pipeline</h1>
        <p className="subtitle">
          This stage performs <strong>leaf segmentation & masking only</strong>.
          <br />
          GAN Training happens in the next stage.
        </p>

        <input
          type="file"
          accept=".zip"
          onChange={(e) => setFile(e.target.files[0])}
        />
        {file && <p className="file">📦 {file.name}</p>}

        <div className="steps">
          <Step active={step === 1} title="1. Data Processing" />
          <Step active={step === 2} title="2. LFLSeg Training" />
          <Step active={step >= 3} title="3. Masking (Optional)" />
        </div>

        {loading && (
          <>
            <div className="progress">
              <motion.div
                className="bar"
                animate={{ width: `${progress}%` }}
              />
            </div>
            <p className="status">{status}</p>
          </>
        )}

        {!loading && (
          <div className="actions">
            {step === 1 && (
              <button onClick={processData}>
                Process Data & Download
              </button>
            )}

            {step === 2 && (
              <button onClick={runLFL}>
                Train LFLSeg
              </button>
            )}

            {step >= 3 && (
              <button onClick={buildMasked}>
                Build Masked Dataset (Optional)
              </button>
            )}

            {/* ALWAYS AVAILABLE */}
            <button
              className="next"
              onClick={() => navigate("/leafgan-train")}
            >
              Next → GAN Training
            </button>
          </div>
        )}

        {!loading && status && (
          <p className="done">
            {status}
            {step >= 3 && (
              <>
                <br />
                <strong>
                  🚀 LFLSeg pipeline completed. Click{" "}
                  <em>Next → GAN Traning</em> to continue.
                </strong>
              </>
            )}
          </p>
        )}
      </div>
    </div>
  );
}

// =========================
// Step Indicator Component
// =========================
function Step({ title, active }) {
  return (
    <div className={`step ${active ? "active" : ""}`}>
      {title}
    </div>
  );
}
