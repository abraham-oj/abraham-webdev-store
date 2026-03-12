import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ExternalLink, X, Download } from "lucide-react";
import SkillsWarRoom from "./SkillsWarRoom";
import CiberseguridadTab from "./CiberseguridadTab";
import Typewriter from "./Typewriter";
import HoloCard from "./HoloCard";
import { cvData } from "../data/cvData";
import { playSound } from "./AudioSystem";
import ServiciosTab from "./ServiciosTab";

/* ── Custom social icon component ── */
function SocialIcon({ name, url, imgSrc, fallback, color }) {
  return (
    <a href={url} target="_blank" rel="noopener noreferrer"
      title={name}
      style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "36px", height: "36px", borderRadius: "50%", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", overflow: "hidden", transition: "0.25s", flexShrink: 0 }}
      onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.15)"; e.currentTarget.style.borderColor = color; e.currentTarget.style.boxShadow = `0 0 10px ${color}60`; }}
      onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.boxShadow = ""; }}>
      {imgSrc
        ? <img src={imgSrc} alt={name} style={{ width: "22px", height: "22px", objectFit: "contain" }} />
        : <span style={{ fontSize: "1rem" }}>{fallback}</span>}
    </a>
  );
}

/* ── Tab config ── */
const TABS = [
  { id: "profile",        label: "👤 Perfil" },
  { id: "servicios",      label: "🛒 Servicios" },
  { id: "experience",     label: "💼 Experiencia" },
  { id: "certifications", label: "📜 Certificaciones" },
  { id: "projects",       label: "🚀 Proyectos" },
  { id: "skills",         label: "⚡ Skills" },
  { id: "gallery",        label: "🎨 Galería" },
  { id: "ciberseguridad", label: "🔐 Ciber" },
];

const SOCIALS = [
  { name: "LinkedIn",  url: "https://www.linkedin.com/in/abraham-o-perez/",  img: "/images/social_linkedin.png" },
  { name: "GitHub",    url: "https://github.com/abraham-oj",                 img: null, fallback: "🐙" },
  { name: "Behance",   url: "https://www.behance.net/abrahamojeda1",         img: "/images/social_behance.png" },
  { name: "Instagram", url: "https://www.instagram.com/abraham_o.perez/",   img: "/images/social_instagram.png" },
  { name: "Facebook",  url: "https://www.facebook.com/zaidojeda",           img: "/images/social_facebook.png" },
  { name: "YouTube",   url: "#",                                             img: "/images/social_youtube.png" },
  { name: "TikTok",    url: "https://www.tiktok.com/@zayo90",               img: null, fallback: "🎵" },
  { name: "WhatsApp",  url: "https://wa.me/522228762812",                   img: "/images/social_whatsapp.png" },
];

export default function Dashboard() {
  const [activeTab, setActiveTab]     = useState("profile");
  const [currentProfile, setProfile]  = useState(cvData.profiles.default);
  const [lightboxImg, setLightboxImg] = useState(null);
  const [isMobile, setIsMobile]       = useState(false);
  const [filter, setFilter]           = useState("all");

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const techTabs = ["projects","skills","ciberseguridad","servicios"];
    if (techTabs.includes(activeTab)) setProfile(cvData.profiles.tech);
    else if (activeTab === "gallery") setProfile(cvData.profiles.creative);
    else setProfile(cvData.profiles.default);
  }, [activeTab]);

  const C = currentProfile.color;

  return (
    <div style={{
      width: "95%", maxWidth: "1500px",
      height: isMobile ? "100svh" : "90vh",
      background: "var(--glass-bg)", backdropFilter: "blur(15px)",
      border: "1px solid var(--glass-border)", borderRadius: isMobile ? "0" : "16px",
      display: "flex", flexDirection: "column", overflow: "hidden",
      boxShadow: "0 0 60px rgba(0,0,0,0.6)",
    }}>

      {/* ── HEADER ── */}
      <header style={{
        padding: isMobile ? "10px 14px" : "14px 24px",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        background: "rgba(0,0,0,0.25)", flexWrap: "wrap", gap: "8px", flexShrink: 0,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px", minWidth: 0 }}>
          <img src={currentProfile.logo} alt="Logo"
            style={{ height: isMobile ? "36px" : "44px", filter: `drop-shadow(0 0 8px ${C})`, transition: "0.5s", flexShrink: 0 }} />
          {!isMobile && (
            <div>
              <div style={{ fontFamily: "Fira Code", fontSize: "0.9rem", color: "#fff", letterSpacing: "2px", fontWeight: "bold" }}>ABRAHAM WEB DEV</div>
              <div style={{ fontFamily: "Fira Code", fontSize: "0.6rem", color: C, letterSpacing: "2px", marginTop: "2px" }}>{currentProfile.role}</div>
            </div>
          )}
        </div>
        {/* Social icons */}
        <div style={{ display: "flex", gap: "6px", alignItems: "center", flexWrap: "wrap" }}>
          {SOCIALS.map(s => <SocialIcon key={s.name} {...s} color={C} />)}
        </div>
      </header>

      <div style={{ flex: 1, display: "flex", overflow: "hidden", flexDirection: isMobile ? "column" : "row", minHeight: 0 }}>

        {/* ── SIDEBAR ── */}
        <nav style={{
          width: isMobile ? "100%" : "200px", minWidth: isMobile ? "100%" : "200px",
          background: "rgba(0,0,0,0.3)", padding: isMobile ? "6px 8px" : "20px 0",
          display: "flex", flexDirection: isMobile ? "row" : "column",
          overflowX: isMobile ? "auto" : "hidden", overflowY: isMobile ? "hidden" : "auto",
          flexShrink: 0, borderRight: isMobile ? "none" : "1px solid rgba(255,255,255,0.04)",
          borderBottom: isMobile ? "1px solid rgba(255,255,255,0.04)" : "none",
          gap: isMobile ? "4px" : "2px",
        }}>
          {!isMobile && (
            <div style={{ textAlign: "center", marginBottom: "20px", padding: "0 12px" }}>
              <div className="box-glow" style={{ width: "90px", height: "90px", borderRadius: "50%", margin: "0 auto 10px", overflow: "hidden", border: `2px solid ${C}`, transition: "0.5s" }}>
                <img src={currentProfile.avatar} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
              <div style={{ fontSize: "0.65rem", color: "#aaa", letterSpacing: "1px" }}>PROTOCOLO GÉMINIS</div>
            </div>
          )}
          {TABS.map(({ id, label }) => (
            <button key={id}
              onClick={() => { setActiveTab(id); playSound("click"); }}
              style={{
                padding: isMobile ? "7px 10px" : "11px 18px",
                cursor: "pointer", border: "none", textAlign: "left",
                color: activeTab === id ? "#fff" : "#555",
                borderLeft: !isMobile && activeTab === id ? `3px solid ${C}` : "3px solid transparent",
                background: activeTab === id ? `${C}14` : "transparent",
                transition: "all 0.2s", fontSize: isMobile ? "0.68rem" : "0.75rem",
                letterSpacing: "0.3px", fontWeight: activeTab === id ? "bold" : "normal",
                whiteSpace: "nowrap", fontFamily: "Fira Code",
              }}
              onMouseEnter={e => { if (activeTab !== id) { e.currentTarget.style.color = "#aaa"; e.currentTarget.style.background = "rgba(255,255,255,0.03)"; } }}
              onMouseLeave={e => { if (activeTab !== id) { e.currentTarget.style.color = "#555"; e.currentTarget.style.background = "transparent"; } }}
            >{label}</button>
          ))}
        </nav>

        {/* ── CONTENT ── */}
        <motion.div key={activeTab}
          initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}
          style={{ flex: 1, padding: isMobile ? "14px" : "28px 40px", overflowY: "auto", position: "relative", minWidth: 0 }}
        >

          {/* PROFILE */}
          {activeTab === "profile" && (
            <div style={{ maxWidth: "720px" }}>
              <h1 style={{ fontSize: isMobile ? "1.8rem" : "3rem", marginBottom: "8px", background: `linear-gradient(to right, #fff, ${C})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", fontFamily: "Fira Code" }}>
                <Typewriter text="Zaid Abraham Ojeda Pérez" speed={75} />
              </h1>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginBottom: "22px", color: "#888", fontSize: "0.88rem" }}>
                <span>🎂 31 años</span><span style={{ color: "#333" }}>|</span>
                <span>📍 Puebla, Pue.</span><span style={{ color: "#333" }}>|</span>
                <span>📞 222-876-2812</span>
              </div>
              <h2 style={{ fontSize: "1.2rem", color: "#fff", marginBottom: "3px" }}>Lic. Administración de Empresas</h2>
              <div style={{ fontSize: "0.82rem", color: C, marginBottom: "22px", fontFamily: "Fira Code" }}>Cédula Prof: 12983576</div>
              <p style={{ fontSize: "1rem", color: "#bbb", lineHeight: 1.8, textAlign: "justify", marginBottom: "32px", borderLeft: `2px solid ${C}`, paddingLeft: "16px" }}>
                {cvData.info.bio}
              </p>
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                <a href={cvData.info.cvFile} download target="_blank" className="btn-cyber"
                  style={{ padding: "11px 22px", background: C, color: "#000", borderRadius: "4px", textDecoration: "none", fontWeight: "bold", fontSize: "0.82rem", display: "flex", alignItems: "center", gap: "6px", boxShadow: `0 0 20px ${C}40` }}>
                  <Download size={15} />DESCARGAR CV
                </a>
                <a href="https://wa.me/522228762812" target="_blank" rel="noopener noreferrer"
                  style={{ padding: "11px 22px", background: "#25D366", color: "#fff", borderRadius: "4px", textDecoration: "none", fontWeight: "bold", fontSize: "0.82rem" }}>
                  💬 CONTRATAR
                </a>
                <a href="#" onClick={e => { e.preventDefault(); setActiveTab("servicios"); }}
                  style={{ padding: "11px 22px", border: `1px solid ${C}`, background: "transparent", color: C, borderRadius: "4px", textDecoration: "none", fontSize: "0.82rem" }}>
                  🛒 Ver Servicios
                </a>
              </div>
              <img src={cvData.profiles.default.logo}
                style={{ position: "absolute", bottom: "30px", right: "30px", width: "80px", opacity: 0.06, filter: "grayscale(100%)", pointerEvents: "none" }} />
            </div>
          )}

          {/* SERVICIOS */}
          {activeTab === "servicios" && <ServiciosTab color={C} />}

          {/* EXPERIENCE */}
          {activeTab === "experience" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              <h2 style={{ color: C, fontFamily: "Fira Code", fontSize: "0.95rem", letterSpacing: "2px" }}>// EXPERIENCIA & DESARROLLO</h2>
              {cvData.experience.map((job, index) => (
                <motion.div key={job.id}
                  initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.08 }}
                  style={{ background: "rgba(255,255,255,0.02)", padding: "20px", borderRadius: "10px", borderLeft: `3px solid ${C}` }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "5px", flexWrap: "wrap", gap: "8px" }}>
                    <h3 style={{ color: "#fff", fontSize: "1.05rem", margin: 0 }}>{job.role}</h3>
                    <span style={{ color: "#000", background: C, padding: "2px 10px", borderRadius: "12px", fontWeight: "bold", fontSize: "0.7rem", flexShrink: 0 }}>{job.period}</span>
                  </div>
                  <div style={{ color: "#888", marginBottom: "10px", fontSize: "0.88rem", fontStyle: "italic" }}>{job.company}</div>
                  <ul style={{ color: "#bbb", fontSize: "0.88rem", paddingLeft: "16px", lineHeight: 1.7, marginBottom: "12px" }}>
                    {job.details.map((d, k) => <li key={k}>{d}</li>)}
                  </ul>
                  {job.links && (
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "7px", borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "10px" }}>
                      {job.links.map((link, i) => (
                        <a key={i} href={link.url} target="_blank" rel="noopener noreferrer"
                          style={{ display: "flex", alignItems: "center", gap: "4px", padding: "5px 12px", borderRadius: "20px", border: `1px solid ${C}50`, color: "#ccc", textDecoration: "none", fontSize: "0.75rem", transition: "0.2s", background: "rgba(0,0,0,0.3)" }}
                          onMouseEnter={e => { e.currentTarget.style.background = C; e.currentTarget.style.color = "#000"; }}
                          onMouseLeave={e => { e.currentTarget.style.background = "rgba(0,0,0,0.3)"; e.currentTarget.style.color = "#ccc"; }}>
                          <ExternalLink size={12} />{link.name}
                        </a>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          )}

          {/* CERTIFICATIONS */}
          {activeTab === "certifications" && (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "20px" }}>
              {cvData.certifications.map(cert => <HoloCard key={cert.id} cert={cert} color={C} />)}
            </div>
          )}

          {/* PROJECTS */}
          {activeTab === "projects" && (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(270px, 1fr))", gap: "20px" }}>
              {cvData.projects.map((p, i) => (
                <motion.div key={i} whileHover={{ y: -5, boxShadow: `0 8px 30px ${C}40` }}
                  style={{ background: "rgba(0,0,0,0.6)", borderRadius: "12px", overflow: "hidden", border: "1px solid rgba(255,255,255,0.07)", transition: "0.3s" }}>
                  {/* Static image only, no video */}
                  <div style={{ height: "180px", background: `linear-gradient(135deg, ${C}15 0%, #000 100%)`, display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}>
                    <div style={{ fontSize: "3rem", opacity: 0.6 }}>
                      {p.title.includes("🧠") ? "🧠" : p.title.includes("🤖") ? "🤖" : p.title.includes("🎬") ? "🎬" : p.title.includes("📊") ? "📊" : "🚀"}
                    </div>
                    <div style={{ position: "absolute", top: 10, right: 10, background: C, color: "#000", padding: "3px 9px", borderRadius: "20px", fontSize: "0.65rem", fontWeight: "bold", fontFamily: "Fira Code" }}>{p.status}</div>
                    {/* decorative circuit lines */}
                    <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.08 }}>
                      <line x1="0" y1="50%" x2="100%" y2="50%" stroke={C} strokeWidth="1" />
                      <line x1="50%" y1="0" x2="50%" y2="100%" stroke={C} strokeWidth="1" />
                      <circle cx="50%" cy="50%" r="30" fill="none" stroke={C} strokeWidth="1" />
                    </svg>
                  </div>
                  <div style={{ padding: "18px" }}>
                    <h3 style={{ color: "#fff", marginBottom: "8px", fontSize: "1.05rem" }}>{p.title}</h3>
                    <p style={{ fontSize: "0.84rem", color: "#888", marginBottom: "14px", lineHeight: 1.5 }}>{p.desc}</p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "5px", marginBottom: "14px" }}>
                      {p.tags.map(t => <span key={t} style={{ fontSize: "0.68rem", border: `1px solid ${C}35`, background: `${C}0c`, padding: "2px 8px", borderRadius: "20px", color: "#bbb" }}>{t}</span>)}
                    </div>
                    {p.link && p.link !== "#" && (
                      <a href={p.link} target="_blank" rel="noopener noreferrer"
                        style={{ display: "inline-flex", alignItems: "center", gap: "5px", fontSize: "0.72rem", color: C, textDecoration: "none", fontFamily: "Fira Code" }}>
                        <ExternalLink size={12} /> Ver proyecto
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* SKILLS */}
          {activeTab === "skills" && <SkillsWarRoom />}

          {/* GALLERY */}
          {activeTab === "gallery" && (
            <div>
              <div style={{ display: "flex", gap: "7px", marginBottom: "20px", flexWrap: "wrap" }}>
                {["all","logotipos","tarjetas","trazos"].map(cat => (
                  <button key={cat} onClick={() => setFilter(cat)}
                    style={{ padding: "6px 16px", background: filter === cat ? C : "rgba(255,255,255,0.07)", color: filter === cat ? "#000" : "#888", border: "none", borderRadius: "20px", cursor: "pointer", textTransform: "uppercase", fontSize: "0.7rem", fontWeight: "bold", transition: "0.2s" }}>
                    {cat === "all" ? "TODO" : cat}
                  </button>
                ))}
              </div>
              <div style={{ columns: isMobile ? "2 130px" : "3 200px", gap: "12px" }}>
                {cvData.gallery.filter(img => filter === "all" || img.category === filter).map(img => (
                  <motion.div layout key={img.src} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    onClick={() => setLightboxImg(img.src)}
                    style={{ breakInside: "avoid", marginBottom: "12px", borderRadius: "6px", overflow: "hidden", border: `1px solid ${C}30`, cursor: "zoom-in" }}>
                    <img src={img.src} alt={img.title} style={{ width: "100%", display: "block" }} />
                    <div style={{ padding: "6px 8px", fontSize: "0.68rem", color: "#aaa", background: "rgba(0,0,0,0.5)" }}>{img.title}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* CIBERSEGURIDAD */}
          {activeTab === "ciberseguridad" && <CiberseguridadTab color={C} />}

        </motion.div>
      </div>

      {/* ── FOOTER ── */}
      <footer style={{ padding: "10px 24px", borderTop: "1px solid rgba(255,255,255,0.04)", background: "rgba(0,0,0,0.4)", color: "#333", fontSize: "0.65rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexShrink: 0 }}>
        <div style={{ fontFamily: "Fira Code" }}>© 2025 <span style={{ color: C }}>Abraham Ojeda</span> · AbrahamWebDev</div>
        <div style={{ display: "flex", alignItems: "center", gap: "7px", fontFamily: "Fira Code" }}>
          <span>ONLINE</span>
          <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#00ff00", boxShadow: "0 0 6px #00ff00" }} />
        </div>
      </footer>

      {/* ── LIGHTBOX ── */}
      <AnimatePresence>
        {lightboxImg && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setLightboxImg(null)}
            style={{ position: "fixed", inset: 0, zIndex: 20000, background: "rgba(0,0,0,0.96)", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}>
            <img src={lightboxImg} style={{ maxWidth: "100%", maxHeight: "90vh", boxShadow: `0 0 50px ${C}`, borderRadius: "4px" }} />
            <button onClick={() => setLightboxImg(null)}
              style={{ position: "absolute", top: 20, right: 20, background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", color: "#fff", cursor: "pointer", borderRadius: "50%", width: "40px", height: "40px", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <X size={20} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
