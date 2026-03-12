import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";

export default function IntroScreen({ onComplete }) {
  const [canSkip, setCanSkip]   = useState(false);
  const [progress, setProgress] = useState(0);
  const [muted, setMuted]       = useState(true); // start muted for autoplay policy
  const videoRef = useRef(null);

  useEffect(() => {
    const handleKey = (e) => { if (e.key === "Escape" && canSkip) onComplete(); };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [canSkip, onComplete]);

  const toggleMute = () => {
    setMuted(v => {
      if (videoRef.current) videoRef.current.muted = !v;
      return !v;
    });
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      style={{ position: "fixed", inset: 0, zIndex: 9999, background: "#000", display: "flex", alignItems: "center", justifyContent: "center" }}
    >
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        onTimeUpdate={(e) => {
          const t = e.target;
          if (!isNaN(t.duration)) setProgress((t.currentTime / t.duration) * 100);
          if (t.currentTime > 1) setCanSkip(true);
        }}
        onEnded={onComplete}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
      >
        <source src="/videos/intro-nuevo.mp4" type="video/mp4" />
      </video>

      {/* overlay gradient bottom */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "30%", background: "linear-gradient(transparent, rgba(0,0,0,0.7))", pointerEvents: "none" }} />

      {/* progress bar */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "3px", background: "rgba(255,255,255,0.08)" }}>
        <div style={{ height: "100%", background: "linear-gradient(90deg,#00bfff,#00ffff,#8a2be2)", width: `${progress}%`, transition: "width 0.2s" }} />
      </div>

      {/* controls */}
      <div style={{ position: "absolute", bottom: "24px", right: "24px", display: "flex", gap: "10px", alignItems: "center" }}>
        <button onClick={toggleMute}
          style={{ background: "rgba(0,0,0,0.55)", border: "1px solid rgba(255,255,255,0.2)", color: "#fff", padding: "8px 14px", fontFamily: "Fira Code", fontSize: "0.68rem", letterSpacing: "1px", cursor: "pointer", backdropFilter: "blur(8px)", borderRadius: "4px" }}>
          {muted ? "🔇 SIN SONIDO" : "🔊 CON SONIDO"}
        </button>
        {canSkip && (
          <motion.button initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }}
            onClick={onComplete}
            style={{ background: "rgba(0,255,255,0.12)", border: "1px solid rgba(0,255,255,0.5)", color: "#00ffff", padding: "8px 18px", fontFamily: "Fira Code", fontSize: "0.68rem", letterSpacing: "2px", cursor: "pointer", backdropFilter: "blur(8px)", borderRadius: "4px" }}>
            SALTAR ▶ [ESC]
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}
