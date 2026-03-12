import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ── Typing terminal ── */
function CyberTerminal({ lines }) {
  const [shown, setShown] = useState([]);
  const [typing, setTyping] = useState("");
  const [lineIdx, setLineIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    if (lineIdx >= lines.length) return;
    const line = lines[lineIdx];
    if (charIdx < line.length) {
      const t = setTimeout(() => {
        setTyping(line.slice(0, charIdx + 1));
        setCharIdx(c => c + 1);
      }, 22);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => {
        setShown(s => [...s, line]);
        setTyping("");
        setCharIdx(0);
        setLineIdx(i => i + 1);
      }, 250);
      return () => clearTimeout(t);
    }
  }, [lineIdx, charIdx, lines]);

  useEffect(() => { if (ref.current) ref.current.scrollTop = ref.current.scrollHeight; }, [shown, typing]);

  const color = (l) => {
    if (l.startsWith("[+]")) return "#00ff88";
    if (l.startsWith("[!]")) return "#ff4466";
    if (l.startsWith("[*]")) return "#00bfff";
    if (l.startsWith(">>>")) return "#ffcc00";
    if (l.startsWith("#")) return "#888";
    return "#ccc";
  };

  return (
    <div ref={ref} style={{ background: "#030a03", padding: "16px", fontFamily: "Fira Code", fontSize: "0.75rem", lineHeight: 1.7, height: "100%", overflowY: "auto", borderRadius: "8px" }}>
      {shown.map((l, i) => <div key={i} style={{ color: color(l) }}>{l}</div>)}
      {typing && <div style={{ color: color(typing) }}>{typing}<span style={{ animation: "blink 1s infinite" }}>█</span></div>}
    </div>
  );
}

/* ── Skill radar ── */
function SkillRadar({ skills, color }) {
  const size = 220;
  const cx = size / 2, cy = size / 2, r = 80;
  const n = skills.length;
  const pts = skills.map((s, i) => {
    const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
    const val = s.val / 100;
    return { x: cx + r * val * Math.cos(angle), y: cy + r * val * Math.sin(angle), lx: cx + (r + 28) * Math.cos(angle), ly: cy + (r + 28) * Math.sin(angle), name: s.name };
  });
  const gridLevels = [0.25, 0.5, 0.75, 1];

  return (
    <svg width={size} height={size} style={{ overflow: "visible" }}>
      {/* grid */}
      {gridLevels.map(lvl => {
        const gpts = Array.from({ length: n }, (_, i) => {
          const a = (Math.PI * 2 * i) / n - Math.PI / 2;
          return `${cx + r * lvl * Math.cos(a)},${cy + r * lvl * Math.sin(a)}`;
        }).join(" ");
        return <polygon key={lvl} points={gpts} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />;
      })}
      {/* axes */}
      {pts.map((p, i) => <line key={i} x1={cx} y1={cy} x2={cx + r * Math.cos((Math.PI * 2 * i) / n - Math.PI / 2)} y2={cy + r * Math.sin((Math.PI * 2 * i) / n - Math.PI / 2)} stroke="rgba(255,255,255,0.08)" strokeWidth="1" />)}
      {/* fill */}
      <polygon points={pts.map(p => `${p.x},${p.y}`).join(" ")} fill={`${color}25`} stroke={color} strokeWidth="1.5" />
      {/* dots */}
      {pts.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r="4" fill={color} style={{ filter: `drop-shadow(0 0 4px ${color})` }} />)}
      {/* labels */}
      {pts.map((p, i) => (
        <text key={i} x={p.lx} y={p.ly} fill="#aaa" fontSize="9" textAnchor="middle" dominantBaseline="middle" fontFamily="Fira Code">{p.name}</text>
      ))}
    </svg>
  );
}

/* ── Tools grid ── */
const TOOLS = [
  { name: "Kali Linux",   icon: "🐧", cat: "OS",        desc: "Pentesting distro" },
  { name: "Arch Linux",   icon: "⚙️", cat: "OS",        desc: "Hardened setup" },
  { name: "Nmap",         icon: "🗺️", cat: "Scanning",  desc: "Port & service scan" },
  { name: "Wireshark",    icon: "🦈", cat: "Analysis",  desc: "Packet capture" },
  { name: "Metasploit",   icon: "💣", cat: "Exploit",   desc: "Framework" },
  { name: "Burp Suite",   icon: "🔬", cat: "Web",       desc: "Web audit" },
  { name: "OSINT Fw.",    icon: "🔭", cat: "OSINT",     desc: "Recon & intel" },
  { name: "Hydra",        icon: "⚡", cat: "Brute",     desc: "Password attack" },
  { name: "John the R.",  icon: "🔑", cat: "Crypto",    desc: "Hash cracker" },
  { name: "SQLmap",       icon: "💉", cat: "Web",       desc: "SQL injection" },
  { name: "Pi-hole",      icon: "🕳️", cat: "Network",   desc: "DNS filtering" },
  { name: "Fail2ban",     icon: "🛡️", cat: "Defense",   desc: "Brute protection" },
];

const TERMINAL_LINES = [
  "# Abraham Web Dev — Ciberseguridad",
  ">>> iniciando módulo de auditoría...",
  "[*] Escaneando red local...",
  "[+] Host activo detectado: 192.168.1.1",
  "[+] Puertos abiertos: 22, 80, 443, 3306",
  "[*] Analizando superficie de ataque...",
  "[!] Vulnerabilidad potencial: SSH versión desactualizada",
  "[+] Iniciando OSINT sobre objetivo...",
  "[*] Recolectando metadatos públicos...",
  "[+] Registros DNS obtenidos",
  "[+] Subdomains encontrados: 3",
  "[*] Ejecutando análisis web...",
  "[!] Header X-Frame-Options: ausente",
  "[!] CSP no configurado",
  "[+] Reporte generado: audit_2025.pdf",
  ">>> Módulo completado. Stay ethical. 🔐",
];

const RADAR_SKILLS = [
  { name: "OSINT",      val: 88 },
  { name: "Web Audit",  val: 85 },
  { name: "Networking", val: 80 },
  { name: "Exploiting", val: 72 },
  { name: "Crypto",     val: 70 },
  { name: "Defense",    val: 90 },
];

export default function CiberseguridadTab({ color = "#00bfff" }) {
  const [activeView, setActiveView] = useState("terminal");
  const [hoveredTool, setHoveredTool] = useState(null);

  return (
    <div style={{ height: "100%", overflowY: "auto" }}>
      {/* Banner */}
      <div style={{ position: "relative", borderRadius: "10px", overflow: "hidden", marginBottom: "22px", height: "120px" }}>
        <img src="/images/retrowave_bg.png" alt="" style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.5) saturate(1.4)" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg,rgba(0,0,30,0.85) 0%,transparent 100%)", display: "flex", flexDirection: "column", justifyContent: "center", padding: "24px 28px" }}>
          <div style={{ fontFamily: "Fira Code", color: color, fontSize: "0.65rem", letterSpacing: "4px", marginBottom: "4px" }}>// MÓDULO ACTIVO</div>
          <div style={{ color: "#fff", fontFamily: "Fira Code", fontSize: "1.4rem", fontWeight: "bold", letterSpacing: "2px" }}>🔐 CIBERSEGURIDAD</div>
        </div>
        <img src="/images/cyber_frames.png" alt="" style={{ position: "absolute", right: 0, top: 0, height: "100%", opacity: 0.18, objectFit: "contain", objectPosition: "right" }} />
      </div>

      {/* View switcher */}
      <div style={{ display: "flex", gap: "8px", marginBottom: "18px", flexWrap: "wrap" }}>
        {[["terminal","⌨️ Terminal"],["radar","📡 Radar"],["tools","🧰 Arsenal"],["services","🛡️ Servicios"]].map(([id, label]) => (
          <button key={id} onClick={() => setActiveView(id)}
            style={{ padding: "7px 16px", background: activeView === id ? color : "rgba(255,255,255,0.06)", border: `1px solid ${activeView === id ? color : "rgba(255,255,255,0.1)"}`, color: activeView === id ? "#000" : "#888", fontFamily: "Fira Code", fontSize: "0.7rem", letterSpacing: "1px", cursor: "pointer", borderRadius: "4px", fontWeight: activeView === id ? "bold" : "normal", transition: "0.2s" }}>
            {label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={activeView} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>

          {/* TERMINAL */}
          {activeView === "terminal" && (
            <div style={{ height: "340px", background: "#030a03", border: "1px solid rgba(0,255,100,0.15)", borderRadius: "10px", overflow: "hidden" }}>
              <div style={{ background: "#0a1a0a", padding: "8px 14px", display: "flex", gap: "6px", alignItems: "center", borderBottom: "1px solid rgba(0,255,100,0.1)" }}>
                <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#ff5f57" }} />
                <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#ffbd2e" }} />
                <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#28c940" }} />
                <span style={{ fontFamily: "Fira Code", fontSize: "0.65rem", color: "#444", marginLeft: "8px" }}>root@abrahamdev:~# audit.sh</span>
              </div>
              <div style={{ height: "calc(100% - 36px)" }}>
                <CyberTerminal lines={TERMINAL_LINES} />
              </div>
            </div>
          )}

          {/* RADAR */}
          {activeView === "radar" && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", alignItems: "start" }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "24px", background: "rgba(0,0,0,0.35)", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.06)" }}>
                <div style={{ fontFamily: "Fira Code", color: color, fontSize: "0.6rem", letterSpacing: "3px", marginBottom: "16px" }}>// RADAR DE COMPETENCIAS</div>
                <SkillRadar skills={RADAR_SKILLS} color={color} />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <div style={{ fontFamily: "Fira Code", color: color, fontSize: "0.6rem", letterSpacing: "3px", marginBottom: "4px" }}>// NIVELES</div>
                {RADAR_SKILLS.map(s => (
                  <div key={s.name}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "Fira Code", fontSize: "0.7rem", color: "#aaa", marginBottom: "4px" }}>
                      <span>{s.name}</span><span style={{ color }}>{s.val}%</span>
                    </div>
                    <div style={{ height: "4px", background: "rgba(255,255,255,0.06)", borderRadius: "2px", overflow: "hidden" }}>
                      <motion.div initial={{ width: 0 }} animate={{ width: `${s.val}%` }} transition={{ duration: 1, delay: 0.2 }}
                        style={{ height: "100%", background: `linear-gradient(90deg, ${color}88, ${color})` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ARSENAL */}
          {activeView === "tools" && (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: "10px" }}>
              {TOOLS.map((t, i) => (
                <motion.div key={i} whileHover={{ scale: 1.04, borderColor: color }}
                  style={{ background: "rgba(0,0,0,0.4)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "8px", padding: "14px 12px", textAlign: "center", cursor: "default", transition: "border-color 0.2s" }}>
                  <div style={{ fontSize: "1.6rem", marginBottom: "6px" }}>{t.icon}</div>
                  <div style={{ fontFamily: "Fira Code", fontSize: "0.72rem", color: "#fff", fontWeight: "bold", marginBottom: "3px" }}>{t.name}</div>
                  <div style={{ fontSize: "0.65rem", color: "#555", marginBottom: "6px" }}>{t.desc}</div>
                  <span style={{ fontFamily: "Fira Code", fontSize: "0.55rem", color: color, border: `1px solid ${color}30`, padding: "1px 6px", borderRadius: "2px" }}>{t.cat}</span>
                </motion.div>
              ))}
            </div>
          )}

          {/* SERVICIOS CIBER */}
          {activeView === "services" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {[
                { icon: "🔍", title: "Auditoría de Páginas Web", desc: "Análisis completo de vulnerabilidades: XSS, SQLi, CSRF, headers de seguridad, exposición de datos y configuración del servidor.", price: "Desde $1,200 MXN" },
                { icon: "🕵️", title: "OSINT & Reconocimiento", desc: "Inteligencia de fuentes abiertas: rastro digital, exposición de datos personales/empresariales, subdominios y metadatos.", price: "Desde $800 MXN" },
                { icon: "🛡️", title: "Hardening de Servidor", desc: "Configuración segura de servidores Linux: firewall, fail2ban, SSH seguro, actualizaciones y monitoreo de intrusos.", price: "Desde $900 MXN" },
                { icon: "📡", title: "Análisis de Red Local", desc: "Escaneo de red, detección de dispositivos no autorizados, análisis de tráfico y recomendaciones de seguridad.", price: "Desde $600 MXN" },
                { icon: "🔐", title: "Consultoría de Seguridad", desc: "Asesoramiento estratégico en seguridad digital para empresas o proyectos personales. Sesión de 1 hora.", price: "$400 MXN / sesión" },
              ].map((s, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.07 }}
                  style={{ display: "grid", gridTemplateColumns: "48px 1fr auto", gap: "14px", alignItems: "center", background: "rgba(0,0,0,0.4)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "8px", padding: "16px 18px", transition: "border-color 0.2s" }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = `${color}50`}
                  onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)"}>
                  <div style={{ fontSize: "1.8rem", textAlign: "center" }}>{s.icon}</div>
                  <div>
                    <div style={{ fontFamily: "Fira Code", color: "#fff", fontSize: "0.82rem", fontWeight: "bold", marginBottom: "4px" }}>{s.title}</div>
                    <div style={{ fontSize: "0.8rem", color: "#666", lineHeight: 1.5 }}>{s.desc}</div>
                  </div>
                  <div style={{ textAlign: "right", minWidth: "120px" }}>
                    <div style={{ fontFamily: "Fira Code", color, fontSize: "0.72rem", fontWeight: "bold", marginBottom: "8px", whiteSpace: "nowrap" }}>{s.price}</div>
                    <a href="https://wa.me/522228762812" target="_blank" rel="noopener noreferrer"
                      style={{ display: "block", padding: "6px 12px", background: "transparent", border: `1px solid ${color}`, color, fontFamily: "Fira Code", fontSize: "0.6rem", letterSpacing: "1px", textDecoration: "none", borderRadius: "4px", textAlign: "center", transition: "0.2s", whiteSpace: "nowrap" }}
                      onMouseEnter={e => { e.currentTarget.style.background = color; e.currentTarget.style.color = "#000"; }}
                      onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = color; }}>
                      CONTRATAR →
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
