import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Brain, Code, Smartphone, Globe, Database } from "lucide-react";
import TerminalApp from "./skills/TerminalApp";
import ObsidianGraph from "./skills/ObsidianGraph";
import CodeEditor from "./skills/CodeEditor";
import DeviceLab from "./skills/DeviceLab";

const ALL_SKILLS = [
  { cat: "Desarrollo Web",     items: [{ n: "React / Astro",       v: 88 },{ n: "HTML + CSS",          v: 95 },{ n: "JavaScript",          v: 85 },{ n: "Node / Express",      v: 72 },{ n: "WordPress",           v: 90 }], color: "#ff5d01" },
  { cat: "Diseño & UX",        items: [{ n: "Figma",               v: 85 },{ n: "UI / UX Design",      v: 82 },{ n: "Branding",            v: 78 },{ n: "Illustrator",         v: 75 },{ n: "Canva Pro",           v: 92 }], color: "#ff00ff" },
  { cat: "Hardware & Redes",   items: [{ n: "Reparación PC/Laptop", v: 96 },{ n: "Networking",          v: 80 },{ n: "Servidores Linux",    v: 85 },{ n: "Pi-hole / DNS",       v: 88 },{ n: "Batocera / RPi",      v: 84 }], color: "#00ffff" },
  { cat: "Ciberseguridad",     items: [{ n: "OSINT",               v: 85 },{ n: "Auditoría Web",       v: 82 },{ n: "Kali Linux",          v: 78 },{ n: "Nmap / Wireshark",   v: 75 },{ n: "Hardening",           v: 88 }], color: "#00ff88" },
  { cat: "Estrategia & Admin", items: [{ n: "ISO 9001",            v: 95 },{ n: "Marketing Digital",   v: 85 },{ n: "CRM / Procesos",      v: 90 },{ n: "Análisis de Datos",  v: 78 },{ n: "Gestión de Equipos", v: 80 }], color: "#4E75FF" },
];

const MODULES = [
  { id: "linux",    title: "TERMINAL",  icon: Terminal,  color: "#00ff00",  comp: <TerminalApp /> },
  { id: "obsidian", title: "CEREBRO",   icon: Brain,     color: "#bc13fe",  comp: <ObsidianGraph /> },
  { id: "code",     title: "IDE",       icon: Code,      color: "#ff5d01",  comp: <CodeEditor /> },
  { id: "hardware", title: "HARDWARE",  icon: Smartphone,color: "#00ffff",  comp: <DeviceLab /> },
];

function AnimatedBar({ val, color, delay = 0 }) {
  return (
    <div style={{ height: "4px", background: "rgba(255,255,255,0.06)", borderRadius: "2px", overflow: "hidden" }}>
      <motion.div initial={{ width: 0 }} whileInView={{ width: `${val}%` }} viewport={{ once: true }}
        transition={{ duration: 0.9, delay, ease: "easeOut" }}
        style={{ height: "100%", background: `linear-gradient(90deg, ${color}55, ${color})`, borderRadius: "2px" }} />
    </div>
  );
}

export default function SkillsWarRoom() {
  const [activeModule, setActiveModule] = useState("linux");
  const [activeSkillCat, setActiveSkillCat] = useState(0);
  const [view, setView] = useState("interactive"); // interactive | skills

  return (
    <div style={{ height: "100%", overflowY: "auto" }}>
      {/* Header + view switch */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px", flexWrap: "wrap", gap: "10px" }}>
        <h2 style={{ color: "#fff", fontFamily: "Fira Code", margin: 0, fontSize: "1rem" }}>// SKILL WAR ROOM</h2>
        <div style={{ display: "flex", gap: "6px" }}>
          {[["interactive","⚡ Interactivo"],["skills","📊 Competencias"]].map(([v, label]) => (
            <button key={v} onClick={() => setView(v)}
              style={{ padding: "6px 14px", background: view === v ? "#fff" : "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", color: view === v ? "#000" : "#888", fontFamily: "Fira Code", fontSize: "0.68rem", cursor: "pointer", borderRadius: "4px", fontWeight: view === v ? "bold" : "normal" }}>
              {label}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">

        {/* ── INTERACTIVE MODULES ── */}
        {view === "interactive" && (
          <motion.div key="interactive" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div style={{ display: "flex", gap: "8px", marginBottom: "12px", overflowX: "auto", paddingBottom: "4px" }}>
              {MODULES.map(mod => (
                <motion.button key={mod.id} whileTap={{ scale: 0.95 }} onClick={() => setActiveModule(mod.id)}
                  style={{ flex: 1, minWidth: "90px", background: activeModule === mod.id ? `${mod.color}18` : "rgba(255,255,255,0.03)", border: `1px solid ${activeModule === mod.id ? mod.color : "rgba(255,255,255,0.08)"}`, borderRadius: "8px", padding: "10px 6px", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: "5px", color: activeModule === mod.id ? "#fff" : "#666", transition: "0.2s" }}>
                  <mod.icon size={18} color={activeModule === mod.id ? mod.color : "#555"} />
                  <span style={{ fontSize: "0.6rem", fontWeight: "bold", letterSpacing: "1px" }}>{mod.title}</span>
                </motion.button>
              ))}
            </div>

            <div className="box-glow" style={{ height: "300px", background: "#050505", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.08)", overflow: "hidden" }}>
              <AnimatePresence mode="wait">
                <motion.div key={activeModule} initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }} style={{ height: "100%", width: "100%" }}>
                  {MODULES.find(m => m.id === activeModule).comp}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        )}

        {/* ── SKILLS BARS ── */}
        {view === "skills" && (
          <motion.div key="skills" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {/* Category tabs */}
            <div style={{ display: "flex", gap: "6px", marginBottom: "18px", overflowX: "auto", paddingBottom: "4px", flexWrap: "wrap" }}>
              {ALL_SKILLS.map((cat, i) => (
                <button key={i} onClick={() => setActiveSkillCat(i)}
                  style={{ padding: "6px 14px", background: activeSkillCat === i ? ALL_SKILLS[i].color : "rgba(255,255,255,0.05)", border: `1px solid ${activeSkillCat === i ? ALL_SKILLS[i].color : "rgba(255,255,255,0.08)"}`, color: activeSkillCat === i ? "#000" : "#888", fontFamily: "Fira Code", fontSize: "0.68rem", cursor: "pointer", borderRadius: "4px", whiteSpace: "nowrap", fontWeight: activeSkillCat === i ? "bold" : "normal", transition: "0.2s" }}>
                  {cat.cat}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div key={activeSkillCat} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}
                style={{ background: "rgba(0,0,0,0.3)", borderRadius: "10px", padding: "20px", border: `1px solid ${ALL_SKILLS[activeSkillCat].color}20` }}>
                <div style={{ fontFamily: "Fira Code", color: ALL_SKILLS[activeSkillCat].color, fontSize: "0.62rem", letterSpacing: "3px", marginBottom: "18px" }}>// {ALL_SKILLS[activeSkillCat].cat.toUpperCase()}</div>
                <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                  {ALL_SKILLS[activeSkillCat].items.map((s, i) => (
                    <div key={s.n}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "Fira Code", fontSize: "0.75rem", color: "#bbb", marginBottom: "5px" }}>
                        <span>{s.n}</span>
                        <span style={{ color: ALL_SKILLS[activeSkillCat].color }}>{s.v}%</span>
                      </div>
                      <AnimatedBar val={s.v} color={ALL_SKILLS[activeSkillCat].color} delay={i * 0.08} />
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* All categories mini overview */}
            <div style={{ marginTop: "20px", display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: "10px" }}>
              {ALL_SKILLS.map((cat, ci) => (
                <div key={ci} onClick={() => setActiveSkillCat(ci)}
                  style={{ background: "rgba(0,0,0,0.3)", border: `1px solid ${cat.color}25`, borderRadius: "8px", padding: "12px", cursor: "pointer", transition: "0.2s" }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = `${cat.color}70`}
                  onMouseLeave={e => e.currentTarget.style.borderColor = `${cat.color}25`}>
                  <div style={{ fontFamily: "Fira Code", fontSize: "0.6rem", color: cat.color, letterSpacing: "1px", marginBottom: "8px" }}>{cat.cat}</div>
                  <div style={{ height: "3px", background: "rgba(255,255,255,0.05)", borderRadius: "2px", overflow: "hidden" }}>
                    <div style={{ height: "100%", background: cat.color, width: `${Math.round(cat.items.reduce((a, b) => a + b.v, 0) / cat.items.length)}%` }} />
                  </div>
                  <div style={{ fontFamily: "Fira Code", fontSize: "0.6rem", color: "#444", marginTop: "4px", textAlign: "right" }}>
                    avg {Math.round(cat.items.reduce((a, b) => a + b.v, 0) / cat.items.length)}%
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
