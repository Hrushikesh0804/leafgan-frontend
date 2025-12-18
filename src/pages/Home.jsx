import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";
import LeafShowcase from '../components/LeafShowcase';

export default function Home() {
  const navigate = useNavigate();

  // Navigate to LFLSeg pipeline
  const handleUpload = () => {
    navigate("/lflseg");
  };

  // Logout handler (can expand later with auth)
 /* const handleLogout = () => {
    localStorage.clear();
    navigate("/login"); // change if your login route differs
  };*/

  return (
    <div className="home">
      {/* 🔹 Top Bar */}
      <div className="home-topbar">
        <button className="upload-btn" onClick={handleUpload}>
          ⬆ Upload Dataset
        </button>

        
      </div>

      {/* 🔹 Hero Section */}
      <section className="hero">
        <div className="hero-left">
          <h2 className="hero-title">
            LeafGAN: An Effective Data Augmentation Method
            <span>for Practical Plant Disease Diagnosis</span>
          </h2>

          {/* Info Cards */}
          <div className="info-cards">
            <div className="info-card green">
              <h4>LFLSeg — Label-free leaf segmentation</h4>
              <p>
                <strong>LFLSeg</strong> isolates leaf regions so augmentation
                operates only on relevant pixels, improving realism and
                efficiency.
              </p>
              <ul>
                <li>Pixel-accurate masks</li>
                <li>Fast on-device inference</li>
              </ul>
            </div>

            <div className="info-card orange">
              <h4>GAN — Disease synthesis</h4>
              <p>
                GANs generate realistic disease patterns. Combined with LFLSeg,
                they preserve leaf structure and texture.
              </p>
              <ul>
                <li>Diverse disease patterns</li>
                <li>Improved robustness</li>
              </ul>
            </div>
          </div>

          {/* Why */}
          <h3 className="why-title">Why this matters</h3>
          <p className="why-text">
            Real field conditions vary widely. LeafGAN generates realistic,
            diverse datasets that help disease detection models generalize
            better.
          </p>

          {/* Impact */}
          <div className="impact-grid">
            <div className="impact-box green-bg">
              <strong>Use cases</strong>
              <ul>
                <li>Rare disease augmentation</li>
                <li>Low-data crop scenarios</li>
                <li>Edge & mobile deployment</li>
              </ul>
            </div>

            <div className="impact-box yellow-bg">
              <strong>Impact</strong>
              <p>
                Less labeling • Faster training • Stronger real-world models
              </p>
            </div>
          </div>

          {/* GitHub */}
          <p className="github-link">
            Github:
            <a
              href="https://github.com/Hrushikesh0804/LEAFGAN"
              target="_blank"
              rel="noreferrer"
            >
              LEAFGAN Repository
            </a>
          </p>
        </div>

        {/* Right Side */}
       <div className="hero-right" style={{ width: 420 }}>
          <LeafShowcase />
          <div style={{ marginTop: 12, fontSize: 13, color: '#444' }}>
         <strong>LFLSeg + GAN</strong> effect.
          </div>
        </div>
      </section>

      {/* Explain */}
      <section className="explain">
        <h3>Design thinking — how it works</h3>
        <p>
          Leaves are segmented first using LFLSeg. GANs then synthesize disease
          textures constrained to the leaf mask, preserving veins, edges, and
          natural appearance.
        </p>
      </section>
    </div>
  );
}
