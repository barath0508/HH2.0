import { useState, useEffect, useRef } from "react";

const css = `
@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&family=DM+Mono:wght@400;500&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }
body { background: #030712; color: #e2e8f0; font-family: 'DM Sans', sans-serif; overflow-x: hidden; }
::-webkit-scrollbar { width: 3px; }
::-webkit-scrollbar-thumb { background: #00ffaa33; border-radius: 2px; }

:root {
  --green: #00ffaa;
  --gold: #f5a623;
  --red: #ff4757;
  --purple: #a78bfa;
  --blue: #38bdf8;
  --bg: #030712;
  --surface: #0a1628;
  --border: rgba(255,255,255,0.06);
  --text: #e2e8f0;
  --muted: #4a5568;
}

/* NAV */
.kp-nav {
  position: fixed; top: 0; left: 0; right: 0; z-index: 200;
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 2rem; height: 52px;
  background: rgba(3,7,18,0.8); backdrop-filter: blur(20px);
  border-bottom: 1px solid var(--border);
}
.kp-nav-logo {
  font-family: 'Bebas Neue', sans-serif; font-size: 20px;
  letter-spacing: 0.15em; color: var(--green);
  text-shadow: 0 0 20px rgba(0,255,170,0.5);
}
.kp-nav-links { display: flex; gap: 1.5rem; }
.kp-nav-btn {
  background: none; border: none; cursor: pointer;
  font-family: 'DM Mono', monospace; font-size: 10px;
  letter-spacing: 0.15em; text-transform: uppercase;
  color: var(--muted); transition: color 0.3s;
  padding: 4px 0; position: relative;
}
.kp-nav-btn::after {
  content: ''; position: absolute; bottom: 0; left: 0; right: 0;
  height: 1px; background: var(--green); transform: scaleX(0);
  transition: transform 0.3s; transform-origin: left;
}
.kp-nav-btn:hover, .kp-nav-btn.active { color: var(--green); }
.kp-nav-btn:hover::after, .kp-nav-btn.active::after { transform: scaleX(1); }

/* SECTIONS */
.kp-section {
  min-height: 100vh; padding: 5rem 2rem 4rem;
  max-width: 1100px; margin: 0 auto;
  display: flex; flex-direction: column; justify-content: center;
}
.kp-tag {
  font-family: 'DM Mono', monospace; font-size: 10px;
  letter-spacing: 0.25em; text-transform: uppercase;
  color: var(--green); margin-bottom: 1.2rem;
  display: flex; align-items: center; gap: 10px; opacity: 0;
  transform: translateY(16px);
  transition: opacity 0.6s ease, transform 0.6s ease;
}
.kp-tag.vis { opacity: 1; transform: translateY(0); }
.kp-tag::before { content: ''; width: 28px; height: 1px; background: var(--green); }
.kp-h { 
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(48px, 8vw, 96px);
  line-height: 0.92; letter-spacing: 0.02em;
  color: var(--text); margin-bottom: 1.5rem;
  opacity: 0; transform: translateY(24px);
  transition: opacity 0.7s ease 0.1s, transform 0.7s ease 0.1s;
}
.kp-h.vis { opacity: 1; transform: translateY(0); }
.kp-h span { color: var(--green); }
.kp-h span.gold { color: var(--gold); }
.kp-body {
  font-size: 15px; line-height: 1.9; color: var(--muted);
  max-width: 640px; opacity: 0; transform: translateY(16px);
  transition: opacity 0.7s ease 0.2s, transform 0.7s ease 0.2s;
}
.kp-body.vis { opacity: 1; transform: translateY(0); }

/* HERO */
.kp-hero { position: relative; overflow: hidden; }
.kp-hero-bg {
  position: absolute; inset: 0; pointer-events: none;
  background:
    radial-gradient(ellipse 60% 50% at 80% 40%, rgba(0,255,170,0.06) 0%, transparent 60%),
    radial-gradient(ellipse 40% 60% at 20% 70%, rgba(167,139,250,0.04) 0%, transparent 60%);
}
.kp-grid-bg {
  position: absolute; inset: 0; pointer-events: none;
  background-image:
    linear-gradient(rgba(0,255,170,0.025) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0,255,170,0.025) 1px, transparent 1px);
  background-size: 80px 80px;
}
.kp-hero-content { position: relative; z-index: 1; }
.kp-hero-title {
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(72px, 14vw, 160px);
  line-height: 0.88; letter-spacing: 0.02em;
  color: var(--text); margin-bottom: 1.5rem;
}
.kp-hero-title .green { color: var(--green); text-shadow: 0 0 40px rgba(0,255,170,0.3); }
.kp-hero-sub {
  font-size: clamp(14px, 2vw, 18px); color: var(--muted);
  max-width: 540px; line-height: 1.8; margin-bottom: 2.5rem;
}
.kp-stats { display: flex; gap: 2rem; flex-wrap: wrap; }
.kp-stat {
  border-left: 2px solid var(--green);
  padding-left: 1rem;
  opacity: 0; transform: translateY(20px);
  transition: opacity 0.5s ease, transform 0.5s ease;
}
.kp-stat.vis { opacity: 1; transform: translateY(0); }
.kp-stat-n {
  font-family: 'Bebas Neue', sans-serif; font-size: 38px;
  color: var(--green); letter-spacing: 0.05em;
  text-shadow: 0 0 20px rgba(0,255,170,0.3);
}
.kp-stat-l { font-size: 11px; color: var(--muted); font-family: 'DM Mono', monospace; }
.kp-scroll-hint {
  position: absolute; bottom: 2rem; left: 50%; transform: translateX(-50%);
  font-family: 'DM Mono', monospace; font-size: 10px; color: var(--muted);
  letter-spacing: 0.2em; display: flex; flex-direction: column; align-items: center; gap: 8px;
  animation: bounce 2s ease-in-out infinite;
}
.kp-scroll-arrow {
  width: 1px; height: 40px;
  background: linear-gradient(var(--green), transparent);
}
@keyframes bounce { 0%,100%{transform:translateX(-50%) translateY(0)} 50%{transform:translateX(-50%) translateY(6px)} }

/* PROBLEM */
.kp-crisis-grid {
  display: grid; grid-template-columns: repeat(2, 1fr);
  gap: 1px; background: var(--border);
  border: 1px solid var(--border); border-radius: 16px;
  overflow: hidden; margin-top: 2.5rem;
}
@media(max-width:600px){ .kp-crisis-grid{ grid-template-columns:1fr; } }
.kp-crisis {
  background: var(--surface); padding: 2rem;
  position: relative; overflow: hidden;
  transition: background 0.4s;
  opacity: 0; transform: translateY(20px);
  transition: opacity 0.6s ease, transform 0.6s ease, background 0.3s;
}
.kp-crisis.vis { opacity: 1; transform: translateY(0); }
.kp-crisis:hover { background: rgba(255,255,255,0.04); }
.kp-crisis::before {
  content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px;
  transition: opacity 0.3s;
}
.kp-crisis:hover::before { opacity: 1; }
.kp-crisis.r::before { background: var(--red); }
.kp-crisis.a::before { background: var(--gold); }
.kp-crisis.p::before { background: var(--purple); }
.kp-crisis.g::before { background: var(--green); }
.kp-crisis-n {
  font-family: 'Bebas Neue', sans-serif; font-size: 52px; line-height: 1;
  margin-bottom: 4px;
}
.kp-crisis.r .kp-crisis-n { color: var(--red); }
.kp-crisis.a .kp-crisis-n { color: var(--gold); }
.kp-crisis.p .kp-crisis-n { color: var(--purple); }
.kp-crisis.g .kp-crisis-n { color: var(--green); }
.kp-crisis-t { font-size: 14px; font-weight: 500; color: var(--text); margin-bottom: 8px; }
.kp-crisis-b { font-size: 12px; color: var(--muted); line-height: 1.7; font-family: 'DM Mono', monospace; }
.kp-crisis-bg {
  position: absolute; bottom: -20px; right: -10px;
  font-family: 'Bebas Neue', sans-serif; font-size: 100px;
  opacity: 0.04; line-height: 1; pointer-events: none;
}

/* SOLUTION */
.kp-sol-grid {
  display: grid; grid-template-columns: repeat(auto-fit,minmax(300px,1fr));
  gap: 16px; margin-top: 2.5rem;
}
.kp-sol {
  background: rgba(255,255,255,0.02); border: 1px solid var(--border);
  border-radius: 12px; padding: 1.5rem; position: relative; overflow: hidden;
  transition: border-color 0.3s, transform 0.3s, background 0.3s;
  opacity: 0; transform: translateY(24px);
}
.kp-sol.vis { opacity: 1; transform: translateY(0); }
.kp-sol:hover {
  border-color: rgba(0,255,170,0.25);
  transform: translateY(-4px);
  background: rgba(0,255,170,0.03);
}
.kp-sol::after {
  content: ''; position: absolute; inset: 0;
  background: radial-gradient(circle at 50% 0%, rgba(0,255,170,0.05) 0%, transparent 60%);
  opacity: 0; transition: opacity 0.3s;
}
.kp-sol:hover::after { opacity: 1; }
.kp-sol-num {
  font-family: 'Bebas Neue', sans-serif; font-size: 64px;
  color: rgba(0,255,170,0.07); position: absolute;
  top: 4px; right: 12px; line-height: 1;
}
.kp-sol-t { font-size: 15px; font-weight: 500; color: var(--green); margin-bottom: 10px; position: relative; }
.kp-sol-b { font-size: 13px; color: var(--muted); line-height: 1.8; position: relative; }
.kp-sol-tag {
  display: inline-block; margin-top: 12px; font-size: 10px;
  font-family: 'DM Mono', monospace; letter-spacing: 0.1em;
  padding: 3px 10px; border-radius: 20px;
  background: rgba(0,255,170,0.08); border: 1px solid rgba(0,255,170,0.2);
  color: var(--green); position: relative;
}

/* FLOW */
.kp-flow { margin-top: 2.5rem; }
.kp-flow-step {
  display: flex; gap: 1.5rem; position: relative;
  opacity: 0; transform: translateX(-20px);
  transition: opacity 0.6s ease, transform 0.6s ease;
}
.kp-flow-step.vis { opacity: 1; transform: translateX(0); }
.kp-flow-left { display: flex; flex-direction: column; align-items: center; width: 44px; flex-shrink: 0; }
.kp-flow-dot {
  width: 44px; height: 44px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-family: 'Bebas Neue', sans-serif; font-size: 18px;
  flex-shrink: 0; position: relative; z-index: 1;
}
.kp-flow-dot::after {
  content: ''; position: absolute; inset: -4px;
  border-radius: 50%; border: 1px solid currentColor;
  opacity: 0.2; animation: ripple 2s ease-in-out infinite;
}
@keyframes ripple { 0%,100%{transform:scale(1);opacity:0.2} 50%{transform:scale(1.15);opacity:0.05} }
.kp-flow-line {
  flex: 1; width: 1px; min-height: 40px;
  background: linear-gradient(to bottom, currentColor, transparent);
  opacity: 0.2;
}
.kp-flow-body { flex: 1; padding-bottom: 2.5rem; }
.kp-flow-badge { font-size: 10px; font-family: 'DM Mono', monospace; letter-spacing: 0.18em; text-transform: uppercase; margin-bottom: 6px; }
.kp-flow-title { font-size: 17px; font-weight: 500; color: var(--text); margin-bottom: 6px; }
.kp-flow-desc { font-size: 13px; color: var(--muted); line-height: 1.75; font-family: 'DM Mono', monospace; }
.kp-flow-chip {
  display: inline-block; margin-top: 10px; font-size: 10px;
  padding: 3px 10px; border-radius: 4px; font-family: 'DM Mono', monospace;
  background: rgba(245,166,35,0.1); border: 1px solid rgba(245,166,35,0.2);
  color: var(--gold);
}

/* TECH */
.kp-tech-wrap { margin-top: 2.5rem; display: flex; flex-direction: column; gap: 3px; }
.kp-layer {
  border: 1px solid var(--border); border-radius: 10px; overflow: hidden;
  opacity: 0; transform: translateX(-16px);
  transition: opacity 0.5s ease, transform 0.5s ease, border-color 0.3s;
}
.kp-layer.vis { opacity: 1; transform: translateX(0); }
.kp-layer:hover { border-color: rgba(255,255,255,0.12); }
.kp-layer-hd {
  display: flex; align-items: center; justify-content: space-between;
  padding: 13px 18px; cursor: pointer; user-select: none;
  transition: background 0.2s;
}
.kp-layer-hd:hover { background: rgba(255,255,255,0.02); }
.kp-layer-lbl { display: flex; align-items: center; gap: 10px; font-size: 11px; font-family: 'DM Mono', monospace; letter-spacing: 0.12em; }
.kp-layer-bar { width: 3px; height: 14px; border-radius: 2px; }
.kp-layer-chev { font-size: 10px; color: var(--muted); transition: transform 0.3s; }
.kp-layer-chev.open { transform: rotate(180deg); }
.kp-layer-body { display: grid; grid-template-columns: repeat(auto-fit,minmax(160px,1fr)); gap: 1px; background: var(--border); }
.kp-layer-node { background: var(--surface); padding: 13px 16px; transition: background 0.2s; }
.kp-layer-node:hover { background: rgba(255,255,255,0.04); }
.kp-layer-nt { font-size: 13px; font-weight: 500; color: var(--text); margin-bottom: 3px; }
.kp-layer-ns { font-size: 11px; color: var(--muted); font-family: 'DM Mono', monospace; }

/* SDG */
.kp-sdg-list { margin-top: 2.5rem; display: flex; flex-direction: column; gap: 10px; }
.kp-sdg {
  display: flex; gap: 1.5rem; align-items: flex-start;
  padding: 1.5rem; border-radius: 12px;
  background: rgba(255,255,255,0.02); border: 1px solid var(--border);
  transition: border-color 0.3s, transform 0.3s;
  opacity: 0; transform: translateY(16px);
  transition: opacity 0.5s ease, transform 0.5s ease, border-color 0.3s;
}
.kp-sdg.vis { opacity: 1; transform: translateY(0); }
.kp-sdg:hover { transform: translateX(6px); }
.kp-sdg-num { font-family: 'Bebas Neue', sans-serif; font-size: 48px; line-height: 1; min-width: 56px; }
.kp-sdg-info { flex: 1; }
.kp-sdg-gl { font-size: 10px; font-family: 'DM Mono', monospace; letter-spacing: 0.2em; text-transform: uppercase; margin-bottom: 4px; opacity: 0.7; }
.kp-sdg-gt { font-size: 16px; font-weight: 500; color: var(--text); margin-bottom: 8px; }
.kp-sdg-gb { font-size: 12px; color: var(--muted); line-height: 1.8; font-family: 'DM Mono', monospace; }
.kp-sdg-tags { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; }
.kp-sdg-pill { font-size: 10px; padding: 2px 10px; border-radius: 20px; font-family: 'DM Mono', monospace; }

/* TICKER */
.kp-ticker-wrap { overflow: hidden; border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); padding: 10px 0; margin: 2rem 0; }
.kp-ticker { display: flex; gap: 3rem; animation: ticker 20s linear infinite; white-space: nowrap; }
@keyframes ticker { from{transform:translateX(0)} to{transform:translateX(-50%)} }
.kp-ticker-item { font-family: 'DM Mono', monospace; font-size: 11px; color: var(--muted); letter-spacing: 0.15em; display: flex; align-items: center; gap: 8px; }
.kp-ticker-dot { width: 4px; height: 4px; border-radius: 50%; background: var(--green); flex-shrink: 0; }

/* FOOTER */
.kp-footer {
  border-top: 1px solid var(--border); padding: 2rem;
  text-align: center; font-family: 'DM Mono', monospace;
  font-size: 11px; color: var(--muted); letter-spacing: 0.12em;
}

/* ANIMATIONS */
@keyframes fadeUp { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
@keyframes glow { 0%,100%{text-shadow:0 0 20px rgba(0,255,170,0.3)} 50%{text-shadow:0 0 50px rgba(0,255,170,0.6)} }
@keyframes scanline {
  0%{transform:translateY(-100%)} 100%{transform:translateY(100vh)}
}
.kp-scanline {
  position: fixed; top: 0; left: 0; right: 0; height: 2px;
  background: linear-gradient(transparent, rgba(0,255,170,0.08), transparent);
  pointer-events: none; z-index: 1000;
  animation: scanline 8s linear infinite;
}
.glowing { animation: glow 3s ease-in-out infinite; }
`;

const SECTIONS = [
  { id: "hero", label: "Home" },
  { id: "problem", label: "Problem" },
  { id: "solution", label: "Solution" },
  { id: "flow", label: "Flow" },
  { id: "tech", label: "Tech" },
  { id: "sdg", label: "SDGs" },
];

const CRISES = [
  { cls: "r", n: "15–30", u: "days", t: "Liquidity Trap", b: "Payment cycle forces farmers into moneylender loans at 24–60% annual interest. Debt renews every season before a seed is sown.", bg: "DEBT" },
  { cls: "a", n: "55%", u: "4G coverage", t: "Connectivity Barrier", b: "Apps require smartphones and data — both fail simultaneously at the mandi. 650,000+ villages effectively unreachable.", bg: "DARK" },
  { cls: "p", n: "80%", u: "unbankable", t: "Credit Invisibility", b: "No formal transaction record, no CIBIL score, no credit. The financial system has never looked at the smallholder farmer.", bg: "VOID" },
  { cls: "g", n: "₹92K", u: "Cr lost yearly", t: "Post-Harvest Wastage", b: "Financial pressure forces distress sales. A farmer who cannot wait sells immediately, regardless of market conditions.", bg: "LOSS" },
];

const SOLUTIONS = [
  { n: "01", t: "Hybrid Offline Ledger", b: "Transactions authenticated, signed, and recorded entirely at the edge — no internet needed. Sync is an accounting event, not a settlement trigger.", tag: "Core innovation" },
  { n: "02", t: "Smart Contract Escrow", b: "The moment the scale finalizes weight, buyer funds lock in a Polygon smart contract. Payment releases automatically. No human approval possible.", tag: "90 sec settlement" },
  { n: "03", t: "Biometric-First Identity", b: "Fingerprint or iris via Aadhaar. No smartphone, PIN, or literacy required. The farmer's body is his credential — universally accessible.", tag: "Zero device required" },
  { n: "04", t: "e-WRS Financial Token", b: "Every transaction mints a blockchain-native Electronic Warehouse Receipt — a transferable token pledgeable for instant crop-pledge loans.", tag: "Collateral on-chain" },
  { n: "05", t: "Kisan Score", b: "Credit identity built from agricultural behavior alone. Crop type, volume, frequency, buyer reputation. No CIBIL needed — 80% unbankable → creditworthy.", tag: "Credit from agriculture" },
  { n: "06", t: "Three-Tier Connectivity", b: "4G MQTT → LoRaWAN 15km mesh → SMS SMPP 2G fallback. Terminal switches invisibly. Zero transactions ever lost.", tag: "Zero data loss" },
];

const FLOW = [
  { c: "#00ffaa", badge: "Step 1 · Hardware", t: "Grain placed on IoT scale", d: "Weight transmitted over hardwired Modbus/RS-232 serial bus to edge unit. Tamper-proof by physical design.", chip: "Modbus · RS-232" },
  { c: "#a78bfa", badge: "Step 2 · Auth", t: "Farmer biometric scan", d: "Fingerprint or iris verified against locally stored Aadhaar hash. Fully offline — no network required for authentication.", chip: "Mantra MFS100 · Offline hash" },
  { c: "#f5a623", badge: "Step 3 · Signing", t: "HSM signs transaction packet", d: "Weight + farmer ID + crop grade + timestamp signed by terminal-specific private key in tamper-proof HSM hardware.", chip: "HSM · MessagePack · 200 bytes" },
  { c: "#ff4757", badge: "Step 4 · Routing", t: "Network-aware sync", d: "Best available path: 4G MQTT → LoRaWAN mesh → SMS SMPP. Offline? PouchDB queues locally until connection restores.", chip: "3-tier fallback · Zero loss" },
  { c: "#a78bfa", badge: "Step 5 · Blockchain", t: "Smart contract triggered", d: "Buyer escrow locked on Polygon PoS automatically. Sub-cent gas fee. 2-second block finality.", chip: "Polygon PoS · Solidity" },
  { c: "#00ffaa", badge: "Step 6 · Settlement", t: "Payment in under 90 seconds", d: "UPI/AEPS credit to farmer's account. Thermal receipt prints. e-WRS minted on-chain. Kisan Score updated.", chip: "< 90 sec · UPI · AEPS · e-WRS" },
];

const LAYERS = [
  { label: "Hardware Layer", color: "#2DD4BF", nodes: [{ t: "Flutter UI", s: "ARM native binary" }, { t: "Mantra MFS100", s: "Biometric reader" }, { t: "HSM Chip", s: "Tx signing key" }, { t: "Solar + Battery", s: "Off-grid power" }, { t: "ESC/POS Thermal", s: "Receipt printer" }] },
  { label: "Edge Processing", color: "#a78bfa", nodes: [{ t: "SQLite", s: "Local ledger" }, { t: "PouchDB", s: "Offline-first sync" }, { t: "MessagePack", s: "Packet serialization" }, { t: "Aadhaar Hash", s: "Offline auth cache" }] },
  { label: "Connectivity", color: "#fb923c", nodes: [{ t: "MQTT / 4G", s: "Primary channel" }, { t: "LoRaWAN", s: "15km dark zone mesh" }, { t: "SMS / SMPP", s: "2G last resort" }] },
  { label: "Cloud — AWS", color: "#f87171", nodes: [{ t: "AWS IoT Core", s: "Fleet + MQTT broker" }, { t: "FastAPI", s: "Business logic" }, { t: "PostgreSQL", s: "ACID ledger" }, { t: "AWS Lambda", s: "Serverless events" }, { t: "Polygon PoS", s: "Smart contracts" }, { t: "CouchDB", s: "Sync target" }] },
  { label: "Outputs", color: "#4ade80", nodes: [{ t: "UPI / AEPS", s: "Farmer payment" }, { t: "e-WRS Token", s: "On-chain receipt" }, { t: "Kisan Score", s: "Credit identity" }, { t: "React PWA", s: "Buyer dashboard" }] },
];

const SDGS = [
  { n: "01", c: "#ef4444", g: "Goal 1", t: "No Poverty", b: "Smart contract escrow eliminates the 15–30 day payment delay — the primary mechanism trapping farmers in debt cycles. Instant liquidity at point of sale breaks seasonal debt before it begins.", tags: ["Instant payment", "Debt cycle end", "500M farmers"] },
  { n: "02", c: "#f59e0b", g: "Goal 2", t: "Zero Hunger", b: "e-WRS crop pledge removes financial pressure forcing distress sales. Farmers wait for better market rates, directly reducing ₹92,651 Cr annual post-harvest wastage.", tags: ["e-WRS pledge", "Distress sale ↓", "Input investment"] },
  { n: "08", c: "#d97706", g: "Goal 8", t: "Decent Work & Economic Growth", b: "Every transaction cryptographically recorded — transforming an informal cash economy into a verifiable financial record. Kisan Score integrates 146M households into formal economy.", tags: ["Kisan Score", "Formal economy", "Rural GDP"] },
  { n: "09", c: "#f97316", g: "Goal 9", t: "Industry, Innovation & Infrastructure", b: "LoRaWAN + MQTT + SMS + solar constitutes new last-mile financial infrastructure — the rails every prior fintech assumed existed but never built.", tags: ["LoRaWAN rails", "Offline-first", "650K+ villages"] },
  { n: "10", c: "#ec4899", g: "Goal 10", t: "Reduced Inequalities", b: "No smartphone, no literacy, no prior bank account required. Kisan Score gives farmers the same capital access that formally employed urban citizens take for granted.", tags: ["Zero device", "Biometric access", "Unbankable → bankable"] },
  { n: "13", c: "#22c55e", g: "Goal 13", t: "Climate Action", b: "Verified yield records via e-WRS unlock crop insurance underwriting — giving farmers a climate shock recovery mechanism that doesn't require moneylenders.", tags: ["Crop insurance", "Climate resilience", "IFC / GCF fundable"] },
];

const TICKER_ITEMS = [
  "500M farmers underserved globally", "₹18 lakh crore annual produce value",
  "90 second weighing-to-payment", "Zero smartphones required",
  "LoRaWAN 15km rural mesh", "Polygon PoS smart contract escrow",
  "Kisan Score — credit from agriculture", "80% unbankable → creditworthy",
  "Three-tier connectivity — zero data loss", "Solar powered — off-grid ready",
];

function useInView(ref, threshold = 0.15) {
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return vis;
}

function AnimEl({ children, delay = 0, cls = "", style = {} }) {
  const ref = useRef();
  const vis = useInView(ref);
  return (
    <div ref={ref} className={`${cls} ${vis ? "vis" : ""}`} style={{ transitionDelay: `${delay}ms`, ...style }}>
      {children}
    </div>
  );
}

function Layer({ layer, delay }) {
  const [open, setOpen] = useState(true);
  const ref = useRef(); const vis = useInView(ref);
  return (
    <div ref={ref} className={`kp-layer ${vis ? "vis" : ""}`} style={{ transitionDelay: `${delay}ms`, borderColor: open ? `${layer.color}33` : "var(--border)" }}>
      <div className="kp-layer-hd" onClick={() => setOpen(o => !o)}>
        <div className="kp-layer-lbl">
          <div className="kp-layer-bar" style={{ background: layer.color }} />
          <span style={{ color: layer.color }}>{layer.label.toUpperCase()}</span>
        </div>
        <span className={`kp-layer-chev ${open ? "open" : ""}`}>▼</span>
      </div>
      {open && (
        <div className="kp-layer-body">
          {layer.nodes.map(n => (
            <div className="kp-layer-node" key={n.t}>
              <div className="kp-layer-nt">{n.t}</div>
              <div className="kp-layer-ns">{n.s}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function KisanPayAnimated() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); });
    }, { threshold: 0.35 });
    SECTIONS.forEach(s => { const el = document.getElementById(s.id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  const scroll = (id) => {
    setActive(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div style={{ background: "#030712", minHeight: "100vh" }}>
      <style>{css}</style>
      <div className="kp-scanline" />

      {/* NAV */}
      <nav className="kp-nav">
        <div className="kp-nav-logo glowing">KISAN PAY</div>
        <div className="kp-nav-links">
          {SECTIONS.map(s => (
            <button key={s.id} className={`kp-nav-btn ${active === s.id ? "active" : ""}`} onClick={() => scroll(s.id)}>{s.label}</button>
          ))}
        </div>
      </nav>

      {/* HERO */}
      <section id="hero" className="kp-section kp-hero" style={{ minHeight: "100vh", justifyContent: "center" }}>
        <div className="kp-hero-bg" />
        <div className="kp-grid-bg" />
        <div className="kp-hero-content" style={{ animation: "fadeUp 0.8s ease forwards" }}>
          <div className="kp-tag vis">
            <span style={{ display: "inline-block", width: 6, height: 6, borderRadius: "50%", background: "var(--green)", boxShadow: "0 0 8px var(--green)", animation: "glow 2s ease-in-out infinite" }} />
            Farm-to-market financial infrastructure
          </div>
          <div className="kp-hero-title">
            KISAN<br /><span className="green glowing">PAY</span>
          </div>
          <p className="kp-hero-sub">
            A solar-powered, offline-first terminal that pays farmers in <strong style={{ color: "var(--green)" }}>90 seconds</strong> at the point of weighing — and turns every transaction into a credit score.
          </p>
          <div className="kp-stats">
            {[
              { n: "500M", l: "Farmers underserved" },
              { n: "₹18L Cr", l: "Annual produce value" },
              { n: "90 sec", l: "Weighing to payment" },
              { n: "0", l: "Smartphones required" },
            ].map((s, i) => (
              <div key={s.n} className="kp-stat vis" style={{ transitionDelay: `${300 + i * 100}ms` }}>
                <div className="kp-stat-n">{s.n}</div>
                <div className="kp-stat-l">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="kp-scroll-hint">
          <span>SCROLL</span>
          <div className="kp-scroll-arrow" />
        </div>
      </section>

      {/* TICKER */}
      <div className="kp-ticker-wrap">
        <div className="kp-ticker">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((t, i) => (
            <span key={i} className="kp-ticker-item">
              <span className="kp-ticker-dot" />
              {t.toUpperCase()}
            </span>
          ))}
        </div>
      </div>

      {/* PROBLEM */}
      <section id="problem" className="kp-section">
        <AnimEl cls="kp-tag">Problem Statement</AnimEl>
        <AnimEl cls="kp-h" delay={100}>
          The farmer who feeds<br />the nation <span>cannot</span><br />access formal finance
        </AnimEl>
        <AnimEl cls="kp-body" delay={200}>
          India's 146 million smallholder farmers contribute 18% of GDP yet operate in a financial vacuum. Four interlocking crises trap them — and no existing solution addresses more than one simultaneously.
        </AnimEl>
        <div className="kp-crisis-grid">
          {CRISES.map((c, i) => (
            <AnimEl key={c.t} cls={`kp-crisis ${c.cls}`} delay={i * 100}>
              <div className="kp-crisis-n">{c.n}<span style={{ fontSize: 18 }}> {c.u}</span></div>
              <div className="kp-crisis-t">{c.t}</div>
              <div className="kp-crisis-b">{c.b}</div>
              <div className="kp-crisis-bg">{c.bg}</div>
            </AnimEl>
          ))}
        </div>
        <AnimEl delay={400} style={{ marginTop: "2rem", padding: "1.5rem 2rem", border: "1px solid rgba(255,71,87,0.2)", borderRadius: 12, background: "rgba(255,71,87,0.04)" }}>
          <div style={{ fontSize: 10, fontFamily: "DM Mono", letterSpacing: "0.2em", color: "var(--red)", marginBottom: 8 }}>THE CORE FAILURE</div>
          <p style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.9, fontFamily: "DM Mono" }}>
            UPI apps, e-NAM, MFI loans, government portals — every existing solution assumes digital readiness: a smartphone, stable 4G, and a bank account. At the rural mandi, all three assumptions fail simultaneously. That is not an edge case. It is the median user.
          </p>
        </AnimEl>
      </section>

      {/* SOLUTION */}
      <section id="solution" className="kp-section">
        <AnimEl cls="kp-tag">Proposed Solution</AnimEl>
        <AnimEl cls="kp-h" delay={100}>
          Built for the <span>mandi</span>,<br />not <span className="gold">despite</span> it
        </AnimEl>
        <AnimEl cls="kp-body" delay={200}>
          KISAN PAY doesn't build another app. It builds the infrastructure layer every app assumes exists but doesn't — six interlocking innovations that collectively solve what no single intervention can.
        </AnimEl>
        <div className="kp-sol-grid">
          {SOLUTIONS.map((s, i) => (
            <AnimEl key={s.n} cls="kp-sol" delay={i * 80}>
              <div className="kp-sol-num">{s.n}</div>
              <div className="kp-sol-t">{s.t}</div>
              <div className="kp-sol-b">{s.b}</div>
              <div className="kp-sol-tag">{s.tag}</div>
            </AnimEl>
          ))}
        </div>
      </section>

      {/* FLOW */}
      <section id="flow" className="kp-section">
        <AnimEl cls="kp-tag">Transaction Flow</AnimEl>
        <AnimEl cls="kp-h" delay={100}>Weighing to <span>wallet</span><br />in 90 seconds</AnimEl>
        <div className="kp-flow">
          {FLOW.map((s, i) => (
            <AnimEl key={i} cls="kp-flow-step" delay={i * 100}>
              <div className="kp-flow-left">
                <div className="kp-flow-dot" style={{ background: `${s.c}15`, border: `1px solid ${s.c}40`, color: s.c }}>{i + 1}</div>
                {i < FLOW.length - 1 && <div className="kp-flow-line" style={{ color: s.c }} />}
              </div>
              <div className="kp-flow-body">
                <div className="kp-flow-badge" style={{ color: s.c }}>{s.badge}</div>
                <div className="kp-flow-title">{s.t}</div>
                <div className="kp-flow-desc">{s.d}</div>
                <div className="kp-flow-chip">{s.chip}</div>
              </div>
            </AnimEl>
          ))}
        </div>
      </section>

      {/* TECH */}
      <section id="tech" className="kp-section">
        <AnimEl cls="kp-tag">Technical Architecture</AnimEl>
        <AnimEl cls="kp-h" delay={100}>Tech <span>Stack</span></AnimEl>
        <AnimEl cls="kp-body" delay={200}>
          Every technology choice flows from one constraint: the system must work completely without internet. Five layers from hardware to output, each independently resilient.
        </AnimEl>
        <div className="kp-tech-wrap">
          {LAYERS.map((l, i) => <Layer key={l.label} layer={l} delay={i * 80} />)}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 10, marginTop: 16 }}>
          {[
            { l: "Frontend", v: "Flutter + React PWA" },
            { l: "Backend", v: "Python / FastAPI" },
            { l: "Database", v: "PostgreSQL + SQLite" },
            { l: "Blockchain", v: "Solidity · Polygon PoS" },
            { l: "Cloud", v: "AWS IoT + Lambda + RDS" },
            { l: "Sync", v: "PouchDB ↔ CouchDB" },
          ].map((item, i) => (
            <AnimEl key={item.l} delay={i * 60} style={{ background: "rgba(255,255,255,0.02)", border: "1px solid var(--border)", borderRadius: 8, padding: "12px 14px" }}>
              <div style={{ fontSize: 10, fontFamily: "DM Mono", letterSpacing: "0.15em", color: "var(--muted)", marginBottom: 4 }}>{item.l.toUpperCase()}</div>
              <div style={{ fontSize: 12, color: "var(--green)", fontFamily: "DM Mono" }}>{item.v}</div>
            </AnimEl>
          ))}
        </div>
      </section>

      {/* SDG */}
      <section id="sdg" className="kp-section">
        <AnimEl cls="kp-tag">Sustainability</AnimEl>
        <AnimEl cls="kp-h" delay={100}>SDG <span>Alignment</span></AnimEl>
        <AnimEl cls="kp-body" delay={200}>Six UN Sustainable Development Goals — each tied to a specific product mechanism, not a general aspiration.</AnimEl>
        <div className="kp-sdg-list">
          {SDGS.map((s, i) => (
            <AnimEl key={s.n} cls="kp-sdg" delay={i * 80} style={{ borderColor: `${s.c}22` }}>
              <div className="kp-sdg-num" style={{ color: s.c }}>{s.n}</div>
              <div className="kp-sdg-info">
                <div className="kp-sdg-gl" style={{ color: s.c }}>{s.g}</div>
                <div className="kp-sdg-gt">{s.t}</div>
                <div className="kp-sdg-gb">{s.b}</div>
                <div className="kp-sdg-tags">
                  {s.tags.map(tag => (
                    <span key={tag} className="kp-sdg-pill" style={{ background: `${s.c}12`, border: `1px solid ${s.c}30`, color: s.c }}>{tag}</span>
                  ))}
                </div>
              </div>
            </AnimEl>
          ))}
        </div>
      </section>

      <footer className="kp-footer">
        KISAN PAY · Farm-to-Market Financial Infrastructure · Built for 500M Smallholder Farmers Globally
      </footer>
    </div>
  );
}
