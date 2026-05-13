import React, { useState, useEffect } from 'react';
import axios from 'axios';
import TerraMap from './Map';

const API_BASE = 'http://localhost:8000/api/v1/parcels/1';

function App() {
  const [telemetry, setTelemetry] = useState(null);
  const [auditStatus, setAuditStatus] = useState(null);
  const [maskData, setMaskData] = useState(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [telemetryRes, auditRes, maskRes] = await Promise.all([
          axios.get(`${API_BASE}/telemetry`),
          axios.get(`${API_BASE}/audit-status`),
          axios.get(`${API_BASE}/spatial-mask`)
        ]);
        setTelemetry(telemetryRes.data);
        setAuditStatus(auditRes.data);
        setMaskData(maskRes.data);
      } catch (err) {
        console.error("Failed to fetch TerraLogic data", err);
      }
    };
    fetchData();
  }, []);

  const handleProofOfLife = async () => {
    setUploading(true);
    try {
      await axios.post(`${API_BASE}/proof-of-life`, {
        media_url: "s3://bucket/video.mp4",
        metadata: {
          gps_lat: -10.05,
          gps_lng: -59.95,
          timestamp: new Date().toISOString()
        }
      });
      alert("Proof of life uploaded. Verification query initiated via Bhashini.");
    } catch (err) {
      console.error(err);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="bg-background text-on-background h-screen w-full relative overflow-hidden font-body-md flex flex-col antialiased dark">
      {/* 3D Map Component */}
      <TerraMap maskData={maskData} />

      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 flex justify-between items-center px-margin-mobile h-16 bg-surface/70 backdrop-blur-xl border-b border-white/5 shadow-sm">
        <button className="text-on-surface-variant hover:bg-white/10 p-2 rounded-full flex items-center justify-center active:opacity-80 active:scale-95 transition-all">
          <span className="material-symbols-outlined">menu</span>
        </button>
        <h1 className="font-headline-md font-bold text-primary tracking-tight">TerraLogic AI</h1>
        <div className="text-primary-fixed flex items-center justify-center p-2">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
        </div>
      </header>

      {/* Map Controls Overlay */}
      <div className="absolute top-24 right-margin-mobile z-40 flex flex-col gap-2">
        <div className="bg-surface-container/80 backdrop-blur-2xl border border-white/5 shadow-lg rounded-full flex flex-col p-1">
          <button className="p-3 text-primary bg-primary/10 rounded-full flex items-center justify-center mb-1">
            <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>draw</span>
          </button>
          <div className="h-px w-full bg-white/5 my-1"></div>
          <button className="p-3 text-on-surface-variant rounded-full flex items-center justify-center hover:text-on-surface">
            <span className="material-symbols-outlined text-[20px]">my_location</span>
          </button>
        </div>
        <div className="bg-surface-container/80 backdrop-blur-2xl border border-white/5 shadow-lg rounded-lg py-2 px-3 flex flex-col items-end">
          <span className="font-data-label text-[10px] text-on-surface-variant leading-none mb-1">AREA</span>
          <span className="font-data-label text-xs text-primary-fixed leading-none">12.4 HA</span>
        </div>
      </div>

      <main className="flex-grow z-10 relative pointer-events-none"></main>

      {/* Bottom Sheet / Registration Panel */}
      <section className="absolute bottom-0 w-full z-50 px-margin-mobile pb-8 pt-4">
        <div className="bg-surface-container-low/85 backdrop-blur-2xl border border-white/5 shadow-[0px_4px_40px_rgba(0,0,0,0.5)] rounded-[1.5rem] p-5 flex flex-col gap-6 relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-1 bg-primary/40 rounded-b-full blur-sm"></div>
          
          <div className="flex items-center justify-between border-b border-white/5 pb-4">
            <div className="flex flex-col">
              <h2 className="font-headline-md text-on-surface mb-1">Continuous Verification</h2>
              <div className="flex items-center gap-2 mt-1">
                <div className="relative w-3 h-3 flex items-center justify-center">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-tertiary opacity-40 animate-ping"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-tertiary"></span>
                </div>
                <span className="font-body-md text-[13px] text-on-surface-variant">
                  {auditStatus ? `Last verify: ${auditStatus.temporal_freshness_days} days ago` : 'Analyzing telemetry...'}
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-surface-container/40 border border-white/5 rounded-xl p-4 flex flex-col justify-between relative overflow-hidden group">
              <div className="absolute -right-4 -top-4 w-16 h-16 bg-primary/10 rounded-full blur-xl group-hover:bg-primary/20 transition-all"></div>
              <div className="flex items-center gap-2 mb-3">
                <span className="material-symbols-outlined text-[16px] text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>eco</span>
                <span className="font-data-label text-on-surface-variant">CO2 SEQ.</span>
              </div>
              <div className="flex items-end gap-1">
                <span className="font-hero-metric-mobile text-primary leading-none">
                  {telemetry ? telemetry.bayesian_estimation.co2_sequestrated_tons : '--'}
                </span>
                <span className="font-body-md text-on-surface-variant leading-tight pb-1">tons</span>
              </div>
              {telemetry && (
                <div className="text-[10px] text-on-surface-variant mt-1">
                  ± {telemetry.bayesian_estimation.uncertainty_margin_tons} ({telemetry.bayesian_estimation.confidence_interval_percent}% conf)
                </div>
              )}
            </div>

            <div className="bg-surface-container/40 border border-white/5 rounded-xl p-4 flex flex-col justify-between relative overflow-hidden group">
              <div className="absolute -right-4 -top-4 w-16 h-16 bg-secondary/10 rounded-full blur-xl group-hover:bg-secondary/20 transition-all"></div>
              <div className="flex items-center gap-2 mb-3">
                <span className="material-symbols-outlined text-[16px] text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>database</span>
                <span className="font-data-label text-on-surface-variant">HEALTH SCORE</span>
              </div>
              <div className="flex items-end gap-1">
                <span className="font-hero-metric-mobile text-on-surface leading-none">
                  {auditStatus ? auditStatus.biodiversity_entropy.toFixed(2) : '--'}
                </span>
                <span className="font-data-label text-[10px] text-on-surface-variant leading-tight pb-1">/1.00</span>
              </div>
            </div>
          </div>

          <button 
            onClick={handleProofOfLife}
            disabled={uploading}
            className="w-full bg-primary-container text-white py-4 rounded-xl font-headline-md text-[18px] font-bold flex justify-center items-center gap-3 relative overflow-hidden transition-transform active:scale-[0.98] hover:opacity-90 disabled:opacity-50"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
            <span className="material-symbols-outlined relative z-10" style={{ fontVariationSettings: "'FILL' 1" }}>linked_camera</span>
            <span className="relative z-10 tracking-wide">{uploading ? 'Initiating...' : 'Upload Proof of Life'}</span>
          </button>
        </div>
      </section>
    </div>
  );
}

export default App;
