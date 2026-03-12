import React, { useState } from "react";
import { motion } from "framer-motion";

const SERVICES = [
  { icon:"🌐", title:"Desarrollo Web",          tags:["React","Astro","WordPress","JS"],   desc:"Sitios, tiendas y apps web a medida. Código limpio, diseño que convierte.", featured:false },
  { icon:"🎨", title:"Diseño Gráfico & UX",     tags:["Figma","UI/UX","Branding"],          desc:"Interfaces, identidades visuales y branding que engancha a tu audiencia.", featured:false },
  { icon:"🧠", title:"Consultoría Tech",         tags:["Estrategia","Auditoría","Digital"],  desc:"Asesoramiento estratégico y auditoría digital para tomar las decisiones correctas.", featured:false },
  { icon:"💻", title:"Reparación PC & Laptops",  tags:["Hardware","Software","Mac","Win"],   desc:"Diagnóstico completo. Pantallas, teclados, RAM, discos, puertos, baterías.", featured:true },
  { icon:"🔧", title:"Mantenimiento Preventivo", tags:["Limpieza","Thermal Paste","SO"],    desc:"Limpieza interna, cambio de pasta térmica, optimización del sistema operativo.", featured:true },
  { icon:"🔓", title:"Desbloqueos & BIOS",       tags:["BIOS","Firmware","Contraseñas"],    desc:"Bypass de contraseñas, reflashing de BIOS y reprogramación de firmware.", featured:true },
  { icon:"🖥️", title:"Servidores Locales",       tags:["NAS","Linux","Networking","SSH"],   desc:"Configuración de servidores domésticos y empresariales con acceso remoto.", featured:false },
  { icon:"🕳️", title:"Pi-hole & Privacidad",     tags:["Pi-hole","DNS","Ad-block"],         desc:"Bloqueo de anuncios a nivel de red. Más velocidad y privacidad.", featured:false },
  { icon:"🎮", title:"Batocera & Retro Gaming",  tags:["Batocera","Emulación","RPi"],       desc:"Convierte tu PC o Raspberry Pi en consola retro con miles de juegos.", featured:false },
  { icon:"🔐", title:"Ciberseguridad",           tags:["OSINT","Auditoría","Kali","Arch"],  desc:"Auditoría de páginas, OSINT, análisis de vulnerabilidades y hardening.", featured:false },
  { icon:"📊", title:"Instalación de SO",        tags:["Windows","Linux","macOS"],          desc:"Instalación, configuración y migración de sistemas operativos.", featured:false },
  { icon:"📡", title:"Bloqueo de Anuncios",      tags:["Red","DNS","Router"],               desc:"Configuración de bloqueadores de publicidad a nivel de red.", featured:false },
];

const PRICING = [
  { tier:"Soporte Técnico", price:"$200", unit:"MXN", highlight:false, items:["Diagnóstico completo","Limpieza y mantenimiento","Actualización de drivers","Instalación de SO","Soporte 48hrs"] },
  { tier:"Presencia Digital", price:"$3,500", unit:"MXN", highlight:true, items:["Diseño 100% personalizado","Hasta 5 secciones","Responsive (móvil)","SEO básico","Formulario de contacto","1 mes soporte"] },
  { tier:"Infraestructura", price:"$1,800", unit:"MXN", highlight:false, items:["Servidor / Pi-hole / Batocera","Instalación completa","Documentación entregada","Capacitación de uso","Soporte remoto 2 semanas"] },
];

export default function ServiciosTab({ color = "#00bfff" }) {
  return (
    <div style={{ overflowY: "auto", height: "100%" }}>
      {/* Banner */}
      <div style={{ position: "relative", borderRadius: "10px", overflow: "hidden", marginBottom: "22px", height: "160px" }}>
        <img src="/images/portada.jpg" alt="" style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.4)" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(100deg,rgba(0,0,30,0.9) 0%,transparent 70%)", display: "flex", flexDirection: "column", justifyContent: "center", padding: "24px 28px" }}>
          <img src="/images/logotipo.png" alt="logo" style={{ height: "44px", marginBottom: "8px", filter: `drop-shadow(0 0 10px ${color})` }} />
          <div style={{ fontFamily: "Fira Code", color, fontSize: "0.62rem", letterSpacing: "4px", marginBottom: "3px" }}>SERVICIO LAS 24 HRS</div>
          <div style={{ color: "#fff", fontSize: "1.3rem", fontWeight: "bold", letterSpacing: "2px" }}>📞 22-28-76-28-12</div>
        </div>
      </div>

      <div style={{ fontFamily: "Fira Code", color, fontSize: "0.6rem", letterSpacing: "4px", marginBottom: "14px", opacity: 0.8 }}>// CATÁLOGO DE SERVICIOS</div>

      {/* Services grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))", gap: "12px", marginBottom: "32px" }}>
        {SERVICES.map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}
            style={{ background: s.featured ? "rgba(0,0,0,0.55)" : "rgba(0,0,0,0.3)", border: `1px solid ${s.featured ? `${color}35` : "rgba(255,255,255,0.06)"}`, borderRadius: "8px", padding: "16px", position: "relative", overflow: "hidden", transition: "all 0.2s" }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = `${color}70`; e.currentTarget.style.background = `${color}08`; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = s.featured ? `${color}35` : "rgba(255,255,255,0.06)"; e.currentTarget.style.background = s.featured ? "rgba(0,0,0,0.55)" : "rgba(0,0,0,0.3)"; }}>
            {s.featured && <div style={{ position: "absolute", top: 0, right: 0, background: color, color: "#000", fontFamily: "Fira Code", fontSize: "0.5rem", letterSpacing: "1px", padding: "2px 7px" }}>★ POPULAR</div>}
            <div style={{ fontSize: "1.5rem", marginBottom: "8px" }}>{s.icon}</div>
            <div style={{ fontFamily: "Fira Code", color: "#fff", fontSize: "0.78rem", fontWeight: "bold", marginBottom: "6px" }}>{s.title}</div>
            <p style={{ color: "#666", fontSize: "0.78rem", lineHeight: 1.6, marginBottom: "10px" }}>{s.desc}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "4px" }}>
              {s.tags.map(t => <span key={t} style={{ fontFamily: "Fira Code", fontSize: "0.55rem", color, border: `1px solid ${color}25`, padding: "1px 6px" }}>{t}</span>)}
            </div>
          </motion.div>
        ))}
      </div>

      <div style={{ fontFamily: "Fira Code", color, fontSize: "0.6rem", letterSpacing: "4px", marginBottom: "14px", opacity: 0.8 }}>// PAQUETES & PRECIOS</div>

      {/* Pricing */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "12px", marginBottom: "28px" }}>
        {PRICING.map((p, i) => (
          <div key={i} style={{ background: p.highlight ? `${color}0a` : "rgba(0,0,0,0.35)", border: `1px solid ${p.highlight ? `${color}50` : "rgba(255,255,255,0.06)"}`, borderRadius: "8px", padding: "20px", display: "flex", flexDirection: "column", position: "relative", overflow: "hidden" }}>
            {p.highlight && <div style={{ position: "absolute", top: 0, right: 0, background: color, color: "#000", fontFamily: "Fira Code", fontSize: "0.5rem", letterSpacing: "2px", padding: "3px 9px" }}>POPULAR</div>}
            <div style={{ fontFamily: "Fira Code", color, fontSize: "0.6rem", letterSpacing: "2px", marginBottom: "6px" }}>{p.tier}</div>
            <div style={{ fontSize: "1.8rem", fontWeight: "bold", color: "#fff", marginBottom: "4px" }}>{p.price} <span style={{ fontSize: "0.8rem", color: "#333" }}>{p.unit}</span></div>
            <ul style={{ listStyle: "none", margin: "12px 0 16px", padding: 0, flex: 1, display: "flex", flexDirection: "column", gap: "6px" }}>
              {p.items.map(item => <li key={item} style={{ fontFamily: "Fira Code", fontSize: "0.65rem", color: "#777" }}><span style={{ color, marginRight: "5px" }}>→</span>{item}</li>)}
            </ul>
            <a href="https://wa.me/522228762812" target="_blank" rel="noopener noreferrer"
              style={{ display: "block", textAlign: "center", padding: "9px", background: p.highlight ? color : "transparent", border: `1px solid ${p.highlight ? color : `${color}40`}`, color: p.highlight ? "#000" : color, fontFamily: "Fira Code", fontSize: "0.65rem", letterSpacing: "2px", textDecoration: "none", borderRadius: "4px", transition: "0.2s" }}
              onMouseEnter={e => { e.currentTarget.style.background = color; e.currentTarget.style.color = "#000"; }}
              onMouseLeave={e => { e.currentTarget.style.background = p.highlight ? color : "transparent"; e.currentTarget.style.color = p.highlight ? "#000" : color; }}>
              SOLICITAR →
            </a>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div style={{ textAlign: "center", padding: "28px", background: "rgba(0,0,0,0.35)", border: `1px solid ${color}20`, borderRadius: "10px" }}>
        <div style={{ fontFamily: "Fira Code", color, fontSize: "0.6rem", letterSpacing: "4px", marginBottom: "10px" }}>// CONTACTO DIRECTO</div>
        <div style={{ fontSize: "1.8rem", fontWeight: "bold", color: "#fff", marginBottom: "5px" }}>📞 22-28-76-28-12</div>
        <div style={{ color: "#444", marginBottom: "18px", fontSize: "0.82rem", fontFamily: "Fira Code" }}>Servicio 24 hrs — Respondo en menos de 2 horas</div>
        <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
          <a href="https://wa.me/522228762812" target="_blank" rel="noopener noreferrer"
            style={{ padding: "11px 24px", background: "#25D366", color: "#fff", fontFamily: "Fira Code", fontSize: "0.75rem", letterSpacing: "2px", textDecoration: "none", borderRadius: "5px", fontWeight: "bold" }}>
            💬 WHATSAPP
          </a>
          <a href="mailto:contacto@abrahamwebdev.com"
            style={{ padding: "11px 24px", background: "transparent", border: `1px solid ${color}`, color, fontFamily: "Fira Code", fontSize: "0.75rem", letterSpacing: "2px", textDecoration: "none", borderRadius: "5px" }}>
            ✉️ EMAIL
          </a>
        </div>
      </div>
    </div>
  );
}
