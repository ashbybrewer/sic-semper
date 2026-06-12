import React, { useState, useEffect, useRef } from "react";

/* ============================================================
   SIC SEMPER — The Tragedy of John Wilkes Booth
   An interactive study of an American radicalization
   In five acts, 1859–1865 · Cumberland Series companion
   ============================================================ */

const C = {
  bg: "#0b0f1a",
  paper: "#101626",
  paper2: "#0d1322",
  red: "#d64541",
  gold: "#f1d9a0",
  ink: "#e9e4d6",
  dim: "#98a1b3",
  steel: "#8fa3bf",
  line: "rgba(241,217,160,0.32)",
  heat: "#e0703f",
};

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700;900&family=Oswald:wght@300;400;500;600&family=Spectral:ital,wght@0,300;0,400;0,500;1,300;1,400;1,500&display=swap');

.ss-root{min-height:100vh;background:
  radial-gradient(1200px 600px at 50% -10%, rgba(214,69,65,0.07), transparent 60%),
  radial-gradient(900px 500px at 50% 110%, rgba(241,217,160,0.05), transparent 60%),
  ${C.bg};
  color:${C.ink}; font-family:'Spectral', Georgia, serif;}
.ss-root *{box-sizing:border-box}
.ss-wrap{max-width:940px;margin:0 auto;padding:0 14px 90px}

/* ---------- top chrome ---------- */
.ss-top{display:flex;align-items:center;justify-content:space-between;gap:10px;
  padding:12px 2px 8px;border-bottom:1px solid ${C.line};position:sticky;top:0;z-index:30;
  background:linear-gradient(${C.bg} 82%, transparent);} 
.ss-brand{font-family:'Cinzel',serif;font-weight:700;letter-spacing:.22em;font-size:13px;color:${C.gold}}
.ss-brand b{color:${C.red};font-weight:900}
.ss-ctrl{display:flex;gap:8px;flex-wrap:wrap}
.ss-tgl{font-family:'Oswald',sans-serif;font-size:10.5px;letter-spacing:.16em;text-transform:uppercase;
  color:${C.dim};background:transparent;border:1px solid ${C.line};padding:5px 9px;cursor:pointer;border-radius:2px}
.ss-tgl.on{color:${C.gold};border-color:${C.gold}}
.ss-tgl:focus-visible{outline:2px solid ${C.gold};outline-offset:2px}

/* ---------- timeline ---------- */
.ss-time{margin:14px 0 6px}
.ss-time svg{display:block;width:100%;height:56px}

/* ---------- layout ---------- */
.ss-main{display:grid;grid-template-columns:1fr;gap:16px;margin-top:8px}
@media(min-width:1000px){.ss-main{grid-template-columns:1fr 230px}}

/* ---------- playbill card ---------- */
.ss-card{position:relative;background:linear-gradient(180deg, ${C.paper}, ${C.paper2});
  border:1px solid ${C.line};outline:1px solid rgba(241,217,160,0.10);outline-offset:4px;
  padding:26px 22px 20px;border-radius:2px;
  box-shadow:0 24px 60px rgba(0,0,0,0.5), inset 0 0 80px rgba(0,0,0,0.35)}
@media(min-width:700px){.ss-card{padding:34px 38px 26px}}
.ss-card::before,.ss-card::after{content:"❧";position:absolute;color:${C.gold};opacity:.5;font-size:15px}
.ss-card::before{top:8px;left:12px}
.ss-card::after{bottom:8px;right:12px;transform:scale(-1,-1)}

.ss-stamp{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:baseline;
  font-family:'Oswald',sans-serif;font-size:11px;letter-spacing:.24em;text-transform:uppercase;color:${C.dim}}
.ss-stamp .d{color:${C.gold}}
.ss-chip{font-family:'Oswald',sans-serif;font-size:10px;letter-spacing:.22em;text-transform:uppercase;
  border:1px solid;padding:3px 8px;border-radius:2px}
.ss-chip.rec{color:${C.gold};border-color:${C.gold}}
.ss-chip.div{color:${C.red};border-color:${C.red}}

.ss-act{margin:14px 0 2px;font-family:'Oswald',sans-serif;font-weight:300;letter-spacing:.5em;
  text-transform:uppercase;font-size:12px;color:${C.red}}
.ss-h1{margin:2px 0 6px;font-family:'Cinzel',serif;font-weight:900;color:${C.gold};
  font-size:clamp(24px,4.6vw,38px);line-height:1.08}
.ss-kick{font-family:'Spectral',serif;font-style:italic;font-weight:300;color:${C.steel};
  font-size:15px;margin:0 0 14px}
.ss-rule{height:1px;background:linear-gradient(90deg,transparent, ${C.line}, transparent);margin:14px 0}

.ss-body p{font-size:16.5px;line-height:1.78;font-weight:300;margin:0 0 14px;color:${C.ink}}
.ss-body p strong{font-weight:500;color:${C.gold}}
.ss-sd{font-family:'Oswald',sans-serif;font-size:11px;letter-spacing:.2em;text-transform:uppercase;
  color:${C.dim};margin:0 0 12px}

.ss-quote{border-left:2px solid ${C.red};padding:6px 0 6px 16px;margin:18px 0}
.ss-quote .t{font-family:'Spectral',serif;font-style:italic;font-size:17px;line-height:1.6;color:${C.gold}}
.ss-quote .a{font-family:'Oswald',sans-serif;font-size:10.5px;letter-spacing:.2em;text-transform:uppercase;
  color:${C.dim};margin-top:6px}
.ss-quote .a b{color:${C.red};font-weight:500}

/* ---------- choices ---------- */
.ss-choices{margin-top:22px;display:flex;flex-direction:column;gap:10px}
.ss-chl{font-family:'Oswald',sans-serif;font-size:11px;letter-spacing:.34em;text-transform:uppercase;color:${C.red};margin-bottom:2px}
.ss-ch{width:100%;text-align:left;background:rgba(241,217,160,0.035);border:1px solid ${C.line};
  border-left:3px solid ${C.gold};padding:13px 14px;cursor:pointer;border-radius:2px;color:${C.ink};
  transition:background .15s,border-color .15s, transform .08s}
.ss-ch:hover{background:rgba(241,217,160,0.09)}
.ss-ch:active{transform:translateY(1px)}
.ss-ch:focus-visible{outline:2px solid ${C.gold};outline-offset:2px}
.ss-ch .t{font-family:'Cinzel',serif;font-weight:600;font-size:15px;letter-spacing:.04em}
.ss-ch .s{font-family:'Spectral',serif;font-style:italic;font-weight:300;font-size:13.5px;color:${C.dim};margin-top:4px}
.ss-ch .f{display:flex;gap:10px;margin-top:7px;font-family:'Oswald',sans-serif;font-size:9.5px;
  letter-spacing:.18em;text-transform:uppercase;color:${C.steel};flex-wrap:wrap}
.ss-ch .f .dv{color:${C.red}}
.ss-ch .f .lt{color:${C.heat}}
.ss-ch.div{border-left-color:${C.red}}
.ss-ch.lock{opacity:.45;cursor:not-allowed;border-left-color:${C.dim}}
.ss-ch.lock:hover{background:rgba(241,217,160,0.035)}
.ss-ch .lockt{font-family:'Oswald',sans-serif;font-size:10px;letter-spacing:.18em;text-transform:uppercase;color:${C.red};margin-top:6px}

/* ---------- meters ---------- */
.ss-side{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;align-content:start}
@media(min-width:1000px){.ss-side{grid-template-columns:1fr;position:sticky;top:64px;align-self:start}}
.ss-m{border:1px solid ${C.line};padding:10px 12px;background:rgba(13,19,34,0.7);border-radius:2px}
.ss-m .n{display:flex;justify-content:space-between;font-family:'Oswald',sans-serif;font-size:10px;
  letter-spacing:.22em;text-transform:uppercase;color:${C.dim}}
.ss-m .n b{color:${C.gold};font-weight:500}
.ss-m .bar{height:5px;background:rgba(255,255,255,0.07);margin-top:8px;position:relative;border-radius:1px;overflow:hidden}
.ss-m .bar i{position:absolute;inset:0;right:auto;transition:width .6s cubic-bezier(.2,.8,.2,1)}
.ss-m .d{font-family:'Spectral',serif;font-style:italic;font-weight:300;font-size:11.5px;color:${C.steel};margin-top:7px;line-height:1.45}

/* ---------- drawer ---------- */
.ss-drawer{margin-top:26px;border-top:1px dashed ${C.line};padding-top:10px}
.ss-drawer summary{cursor:pointer;list-style:none;font-family:'Oswald',sans-serif;font-size:11px;
  letter-spacing:.3em;text-transform:uppercase;color:${C.dim}}
.ss-drawer summary::-webkit-details-marker{display:none}
.ss-drawer summary:hover{color:${C.gold}}
.ss-drawer[open] summary{color:${C.gold}}
.ss-dh{margin:14px 0 6px;font-family:'Oswald',sans-serif;font-size:10px;letter-spacing:.24em;text-transform:uppercase}
.ss-dh.s{color:${C.gold}} .ss-dh.m{color:${C.steel}} .ss-dh.c{color:${C.heat}}
.ss-di{font-size:13.5px;font-weight:300;line-height:1.6;color:${C.dim};margin:0 0 7px;padding-left:16px;position:relative}
.ss-di::before{position:absolute;left:0;top:0}
.ss-di.s::before{content:"✦";color:${C.gold}}
.ss-di.m::before{content:"◆";color:${C.steel}}
.ss-di.c::before{content:"⚑";color:${C.heat}}

/* ---------- ending ---------- */
.ss-end{border:1px solid ${C.line};margin-top:8px;padding:24px 20px;text-align:center;
  background:rgba(0,0,0,0.28);border-radius:2px}
.ss-end .k{font-family:'Oswald',sans-serif;font-size:10px;letter-spacing:.4em;text-transform:uppercase;color:${C.dim}}
.ss-end h2{font-family:'Cinzel',serif;font-weight:900;font-size:clamp(22px,4.4vw,34px);color:${C.red};margin:8px 0 2px}
.ss-end .ep{max-width:640px;margin:14px auto 0;text-align:left}
.ss-end .ep p{font-size:15.5px;line-height:1.75;font-weight:300;margin:0 0 12px}
.ss-aft{max-width:640px;margin:8px auto 0;text-align:left}
.ss-aft .h{font-family:'Oswald',sans-serif;font-size:10px;letter-spacing:.3em;text-transform:uppercase;color:${C.gold};margin:14px 0 8px}
.ss-aft .i{font-size:13.5px;font-weight:300;line-height:1.62;color:${C.dim};margin:0 0 7px;padding-left:14px;border-left:1px solid ${C.line}}
.ss-dep{display:inline-block;margin-top:16px;font-family:'Oswald',sans-serif;font-size:10px;letter-spacing:.24em;
  text-transform:uppercase;color:${C.red};border:1px solid ${C.red};padding:5px 10px;transform:rotate(-2deg)}
.ss-endbtns{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:22px}
.ss-btn{font-family:'Cinzel',serif;font-weight:700;letter-spacing:.18em;font-size:12px;text-transform:uppercase;
  color:${C.gold};background:transparent;border:1px solid ${C.gold};padding:11px 18px;cursor:pointer;border-radius:2px}
.ss-btn:hover{background:rgba(241,217,160,0.1)}
.ss-btn.r{color:${C.red};border-color:${C.red}}
.ss-btn:focus-visible{outline:2px solid ${C.gold};outline-offset:2px}

/* ---------- curtain ---------- */
.ss-cur{position:fixed;inset:0;z-index:100;background:${C.bg};overflow:hidden}
.ss-cur .lime{position:absolute;inset:0;background:radial-gradient(640px 420px at 50% 58%, rgba(241,217,160,0.16), transparent 70%)}
.ss-half{position:absolute;top:0;bottom:0;width:52%;
  background:repeating-linear-gradient(90deg,#6d1816 0 26px,#4a0f0e 26px 52px),linear-gradient(180deg,rgba(0,0,0,.15),rgba(0,0,0,.55));
  background-blend-mode:multiply;box-shadow:inset 0 -120px 120px rgba(0,0,0,.6);
  transition:transform 2.6s cubic-bezier(.65,0,.25,1)}
.ss-half.l{left:0;border-right:6px solid #2c0908}
.ss-half.r{right:0;border-left:6px solid #2c0908}
.ss-cur.open .l{transform:translateX(-104%)}
.ss-cur.open .r{transform:translateX(104%)}
.ss-cur .bill{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;
  text-align:center;padding:24px;z-index:2}
.ss-cur .eyebrow{font-family:'Oswald',sans-serif;font-size:11px;letter-spacing:.5em;text-transform:uppercase;color:${C.dim}}
.ss-cur h1{font-family:'Cinzel',serif;font-weight:900;color:${C.gold};margin:14px 0 4px;
  font-size:clamp(40px,9vw,84px);line-height:1;text-shadow:0 0 40px rgba(241,217,160,.18)}
.ss-cur h1 span{color:${C.red}}
.ss-cur .sub{font-family:'Cinzel',serif;font-weight:600;letter-spacing:.3em;font-size:clamp(11px,2.2vw,15px);
  text-transform:uppercase;color:${C.ink};margin-top:4px}
.ss-cur .desc{font-family:'Spectral',serif;font-style:italic;font-weight:300;color:${C.steel};
  font-size:15px;max-width:520px;margin:18px auto 0;line-height:1.7}
.ss-cur .orn{color:${C.red};letter-spacing:1em;margin:18px 0 0;font-size:13px}
.ss-cur .go{margin-top:30px}
@media (prefers-reduced-motion: reduce){
  .ss-half{transition:none}
  .ss-m .bar i{transition:none}
}

/* ---------- footer ---------- */
.ss-foot{margin-top:30px;border-top:1px solid ${C.line};padding-top:14px;
  font-family:'Oswald',sans-serif;font-size:10px;letter-spacing:.2em;text-transform:uppercase;
  color:${C.dim};line-height:2;text-align:center}
.ss-foot .g{color:${C.gold}} .ss-foot .r{color:${C.red}} .ss-foot .s{color:${C.steel}}
`;

/* ============================================================
   PROCEDURAL AUDIO — synthesized ambience beds, no samples
   ============================================================ */
let ACTX = null, MASTER = null, BED = null;
function actx() {
  if (typeof window === "undefined") return null;
  if (!ACTX) {
    const A = window.AudioContext || window.webkitAudioContext;
    if (!A) return null;
    ACTX = new A();
    MASTER = ACTX.createGain();
    MASTER.gain.value = 0.5;
    MASTER.connect(ACTX.destination);
  }
  if (ACTX.state === "suspended") { try { ACTX.resume(); } catch (e) {} }
  return ACTX;
}
function noiseBuf(ctx, type) {
  const n = ctx.sampleRate * 2;
  const b = ctx.createBuffer(1, n, ctx.sampleRate);
  const d = b.getChannelData(0);
  let last = 0;
  for (let i = 0; i < n; i++) {
    const w = Math.random() * 2 - 1;
    if (type === "brown") { last = (last + 0.02 * w) / 1.02; d[i] = last * 3.4; }
    else d[i] = w * 0.6;
  }
  return b;
}
function stopBed() {
  if (!BED) return;
  const old = BED; BED = null;
  try { old.g.gain.linearRampToValueAtTime(0, ACTX.currentTime + 0.8); } catch (e) {}
  if (old.timer) clearInterval(old.timer);
  setTimeout(() => {
    old.nodes.forEach(n => { try { n.stop && n.stop(); } catch (e) {} try { n.disconnect && n.disconnect(); } catch (e) {} });
    try { old.g.disconnect(); } catch (e) {}
  }, 950);
}
function startBed(kind) {
  const ctx = actx(); if (!ctx) return;
  if (BED && BED.kind === kind) return;
  stopBed();
  const g = ctx.createGain(); g.gain.value = 0; g.connect(MASTER);
  const nodes = [];
  const mkNoise = (type, fq, vol, bp, q) => {
    const s = ctx.createBufferSource(); s.buffer = noiseBuf(ctx, type); s.loop = true;
    const f = ctx.createBiquadFilter();
    if (bp) { f.type = "bandpass"; f.frequency.value = fq; f.Q.value = q || 1; }
    else { f.type = "lowpass"; f.frequency.value = fq; }
    const gv = ctx.createGain(); gv.gain.value = vol;
    s.connect(f); f.connect(gv); gv.connect(g); s.start();
    nodes.push(s, f, gv); return { s, f, gv };
  };
  const tone = (fr, vol, type) => {
    const o = ctx.createOscillator(); o.type = type || "sine"; o.frequency.value = fr;
    const gv = ctx.createGain(); gv.gain.value = vol;
    o.connect(gv); gv.connect(g); o.start();
    nodes.push(o, gv); return o;
  };
  let timer = null;
  if (kind === "theater") {
    mkNoise("brown", 420, 0.5);
    tone(110, 0.012);
    timer = setInterval(() => {
      if (!ACTX) return;
      const s = ctx.createBufferSource(); s.buffer = noiseBuf(ctx, "white");
      const f = ctx.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 900; f.Q.value = 0.7;
      const gv = ctx.createGain(); gv.gain.value = 0;
      s.connect(f); f.connect(gv); gv.connect(g); s.start();
      const t = ctx.currentTime;
      gv.gain.linearRampToValueAtTime(0.045, t + 1.2);
      gv.gain.linearRampToValueAtTime(0, t + 3);
      setTimeout(() => { try { s.stop(); } catch (e) {} }, 3300);
    }, 9000);
  } else if (kind === "parlor") {
    mkNoise("brown", 230, 0.42);
    tone(55, 0.02); tone(55.6, 0.02);
  } else if (kind === "night") {
    mkNoise("brown", 210, 0.34);
    timer = setInterval(() => {
      const o = ctx.createOscillator(); o.type = "triangle";
      o.frequency.value = 3700 + Math.random() * 700;
      const gv = ctx.createGain(); gv.gain.value = 0;
      o.connect(gv); gv.connect(g); o.start();
      const t = ctx.currentTime;
      gv.gain.linearRampToValueAtTime(0.018, t + 0.03);
      gv.gain.exponentialRampToValueAtTime(0.0001, t + 0.26);
      setTimeout(() => { try { o.stop(); } catch (e) {} }, 420);
    }, 800);
  } else if (kind === "river") {
    const w = mkNoise("brown", 300, 0.5);
    const lfo = ctx.createOscillator(); lfo.frequency.value = 0.12;
    const lg = ctx.createGain(); lg.gain.value = 0.16;
    lfo.connect(lg); lg.connect(w.gv.gain); lfo.start();
    nodes.push(lfo, lg);
  } else if (kind === "fire") {
    mkNoise("brown", 150, 0.4);
    timer = setInterval(() => {
      const s = ctx.createBufferSource(); s.buffer = noiseBuf(ctx, "white");
      const f = ctx.createBiquadFilter(); f.type = "bandpass";
      f.frequency.value = 600 + Math.random() * 1800; f.Q.value = 2.4;
      const gv = ctx.createGain(); gv.gain.value = 0.04 + Math.random() * 0.05;
      s.connect(f); f.connect(gv); gv.connect(g); s.start();
      const t = ctx.currentTime;
      gv.gain.setValueAtTime(gv.gain.value, t);
      gv.gain.exponentialRampToValueAtTime(0.0001, t + 0.12 + Math.random() * 0.15);
      setTimeout(() => { try { s.stop(); } catch (e) {} }, 360);
    }, 95);
  } else if (kind === "pulse") {
    tone(48, 0.034); tone(96, 0.01);
    mkNoise("brown", 120, 0.2);
  } else if (kind === "dirge") {
    tone(110, 0.02); tone(164.8, 0.013); tone(82.4, 0.012);
    mkNoise("brown", 190, 0.22);
  } else {
    mkNoise("brown", 300, 0.35);
  }
  g.gain.linearRampToValueAtTime(1, ctx.currentTime + 1.8);
  BED = { g, nodes, timer, kind };
}
function setMuted(m) { if (MASTER) MASTER.gain.value = m ? 0 : 0.5; }
function speak(text, on) {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  try { window.speechSynthesis.cancel(); } catch (e) {}
  if (!on || !text) return;
  const u = new window.SpeechSynthesisUtterance(text);
  u.rate = 0.95; u.pitch = 0.8;
  try { window.speechSynthesis.speak(u); } catch (e) {}
}

/* ============================================================
   SMALL COMPONENTS
   ============================================================ */
const METER_DEFS = [
  { k: "F", name: "Fanaticism", col: C.red,   d: "The closing of a mind. High values bar the exits." },
  { k: "C", name: "Celebrity",  col: C.gold,  d: "The other life — the one on the playbills." },
  { k: "$", name: "Fortune",    col: "#cdd6e6", d: "He bankrolled the plot himself." },
  { k: "T", name: "Tether",     col: C.steel, d: "Mother, Edwin, Asia, Lucy. What still holds him." },
  { k: "H", name: "Pursuit",    col: C.heat,  d: "The manhunt. Twelve days, two thousand men." },
];
function clamp(v) { return Math.max(0, Math.min(100, v)); }

function Meters({ m, showHeat }) {
  return (
    <div className="ss-side" aria-label="condition of the player">
      {METER_DEFS.filter(x => x.k !== "H" || showHeat).map(x => (
        <div className="ss-m" key={x.k}>
          <div className="n"><span>{x.name}</span><b>{m[x.k]}</b></div>
          <div className="bar"><i style={{ width: m[x.k] + "%", background: x.col }} /></div>
          <div className="d">{x.d}</div>
        </div>
      ))}
    </div>
  );
}

const ACT_TICKS = [
  { k: "PRO", x: 4 },  { k: "I", x: 18 }, { k: "II", x: 34 },
  { k: "III", x: 50 }, { k: "IV", x: 66 }, { k: "V", x: 82 }, { k: "EPI", x: 96 },
];
function actX(act) {
  const map = { 0: 4, 1: 18, 2: 34, 3: 50, 4: 66, 5: 82, 6: 96 };
  return map[act] == null ? 4 : map[act];
}
function Timeline({ act, divergedAct, divergedLabel }) {
  const px = actX(act);
  return (
    <div className="ss-time" aria-hidden="true">
      <svg viewBox="0 0 100 28" preserveAspectRatio="none">
        <line x1="2" y1="18" x2="98" y2="18" stroke={C.line} strokeWidth="0.5" />
        <line x1="2" y1="18" x2={px} y2="18" stroke={C.gold} strokeWidth="0.9" />
        {divergedAct != null && (
          <g>
            <path d={"M " + actX(divergedAct) + " 18 L " + Math.min(98, actX(divergedAct) + 26) + " 7"}
              stroke={C.red} strokeWidth="0.9" strokeDasharray="2 1.4" fill="none" />
            <circle cx={actX(divergedAct)} cy="18" r="1.5" fill={C.red} />
            <text x={Math.min(72, actX(divergedAct) + 4)} y="5"
              fill={C.red} fontSize="3.4" fontFamily="Oswald, sans-serif" letterSpacing="0.6">
              {divergedLabel || "COUNTERFACTUAL"}
            </text>
          </g>
        )}
        {ACT_TICKS.map(t => (
          <g key={t.k}>
            <line x1={t.x} y1="15.5" x2={t.x} y2="20.5" stroke={C.line} strokeWidth="0.5" />
            <text x={t.x} y="26" textAnchor="middle" fill={act >= ACT_TICKS.indexOf(t) ? C.gold : C.dim}
              fontSize="3.2" fontFamily="Oswald, sans-serif" letterSpacing="0.6">{t.k}</text>
          </g>
        ))}
        <circle cx={px} cy="18" r="1.8" fill={C.gold} />
      </svg>
    </div>
  );
}

function Quote({ q }) {
  if (!q) return null;
  return (
    <div className="ss-quote">
      <div className="t">{q.t}</div>
      <div className="a"><b>{q.tag === "sourced" ? "✦ sourced" : q.tag === "attributed" ? "✦ attributed" : "◆ modeled"}</b> · {q.a}</div>
    </div>
  );
}

function Drawer({ n }) {
  const s = n.sourced || [], m = n.modeled || [], c = n.contested || [];
  if (!s.length && !m.length && !c.length) return null;
  return (
    <details className="ss-drawer">
      <summary>Sources &amp; Stagecraft ▾</summary>
      {s.length > 0 && <div className="ss-dh s">✦ Sourced — the documentary record</div>}
      {s.map((x, i) => <div className="ss-di s" key={"s" + i}>{x}</div>)}
      {m.length > 0 && <div className="ss-dh m">◆ Modeled — counterfactual reasoning &amp; invented dialogue</div>}
      {m.map((x, i) => <div className="ss-di m" key={"m" + i}>{x}</div>)}
      {c.length > 0 && <div className="ss-dh c">⚑ Contested — the record disagrees with itself</div>}
      {c.map((x, i) => <div className="ss-di c" key={"c" + i}>{x}</div>)}
    </details>
  );
}

/* ============================================================
   THE NODES — Prologue, Act I, Act II (+ Favored Player branch)
   ============================================================ */
export const NODES = {

P0: { act: 0, amb: "theater", date: "Before the play", place: "Proscenium",
  title: "The Argument",
  kicker: "In the old playbills, the Argument told you what the tragedy would prove.",
  body: [
    `You are about to play John Wilkes Booth — born May 10, 1838, near Bel Air, Maryland; ninth child of the mad tragedian Junius Brutus Booth; named for a radical; raised among actors; dead at twenty-six with a soldier's bullet through his neck and the word useless on his lips. This play does not mourn him and does not ask your sympathy. It asks your attention.`,
    `It is a study of a radicalization: how a vain, gifted, beloved young man closed every door out of his own hatred until only one act remained. You will be offered those doors. Some will open. Some — depending on the man you have built — will not. That is the lesson, and it is the only mechanic that matters here.`,
    `Every scene is split below the fold into what the record says (✦), what this play invents (◆), and where historians still argue (⚑). Period racial language appears once, as witnesses wrote it down, redacted. The violence is shown without relish. When you depart the documented record, the timeline above will fork in red and stay forked.`,
  ],
  sourced: [
    `Birth, family, and naming: Booth family records; Asia Booth Clarke's memoir of her brother (The Unlocked Book, pub. 1938).`,
    `Asia recorded that a fortune-teller read his palm at fourteen and promised a grand life but a short, bad end — a story the family retold all his life.`,
  ],
  modeled: [
    `The second-person framing, all interior monologue, and every counterfactual branch are constructions of this play, labeled at each scene.`,
  ],
  choices: [
    { t: "Raise the lights on Richmond, November 1859", sub: "Act the First — The Spectacle", go: "A1_MUSTER" },
  ],
},

A1_MUSTER: { act: 1, amb: "theater", date: "Late November 1859", place: "Marshall Theatre, Richmond, Virginia",
  title: "The Borrowed Uniform",
  kicker: "Act I, Scene 1 — in which a supporting player smells a larger stage.",
  body: [
    `You are twenty-one, billed small as J. B. Wilkes so as not to embarrass the family name while you learn the trade. Richmond loves you anyway — the black hair, the fencer's grace, the voice still finding its weight. It is a good life. It is not a large one.`,
    `Then the news arrives like a drum: John Brown, the abolitionist raider of Harpers Ferry, will hang at Charlestown on the second of December. The Richmond Grays muster at the depot to guard the scaffold against rescue. You hold no enlistment. You hold a rehearsal schedule. The train is leaving.`,
  ],
  sourced: [
    `Booth performed with the Richmond stock company in 1859 under the name J. B. Wilkes.`,
    `He talked his way aboard the Richmond Grays' train and obtained pieces of uniform from members of the company; he stood in their ranks at Charlestown on December 2, 1859.`,
  ],
  modeled: [
    `The rehearsal-versus-train framing compresses several days of November 1859 into a single choice.`,
  ],
  choices: [
    { t: "Buy the uniform. Board the train.", sub: "A man should see history. A man should be seen at it.", d: { F: 10, C: -2 }, go: "A1_SCAFFOLD" },
    { t: "Stay with the company. You have lines to learn.", sub: "Let the soldiers have their hanging. You have a Tuesday matinee.", d: { C: 6, T: 3 }, go: "A1_STAYED", diverge: "DEC 1859 — STAYED IN RICHMOND" },
  ],
},

A1_SCAFFOLD: { act: 1, amb: "night", date: "December 2, 1859", place: "Charlestown, Virginia",
  title: "The Scaffold Lesson",
  kicker: "Act I, Scene 2 — fifteen hundred soldiers, one calm old man.",
  body: [
    `Cold field, fixed bayonets, and in the middle of it all the old man rides in seated on his own coffin. You expected a monster. John Brown looks like a deacon. He says nothing theatrical. He does not tremble. When the trap falls you go white, and a man beside you presses whiskey on you and laughs that you look worse than the condemned.`,
    `You hate everything Brown died for. And yet, riding home, you cannot stop turning the thing over: one man, one act of violence, and the whole republic now says his name. The scaffold was a stage. The stage was the country. You will spend six years forgetting which lesson you actually learned here.`,
  ],
  quote: { t: "He was a brave old man.", a: "Booth on John Brown, in later conversation and in his 1860 draft speech", tag: "sourced" },
  sourced: [
    `Witnesses placed Booth in the Grays' ranks at the execution; the pale face and offered whiskey come from accounts of fellow militiamen.`,
    `Booth's surviving 1860 draft speech condemns abolitionism violently while expressing open admiration for Brown's nerve.`,
  ],
  modeled: [
    `The interior conclusion — martyrdom as theater — is this play's reading of what Charlestown deposited in him; he never wrote it so plainly.`,
  ],
  choices: [
    { t: "A man may become an idea. Remember this.", sub: "The seed, watered.", d: { F: 12 }, go: "A2_PROMISE" },
    { t: "His calm frightens you. Put it away.", sub: "Some doors you close from the inside.", d: { F: 4, T: 3 }, go: "A2_PROMISE" },
  ],
},

A1_STAYED: { act: 1, amb: "theater", date: "December 1859", place: "Marshall Theatre, Richmond",
  title: "The Matinee",
  kicker: "A counterfactual hairline — perhaps not even a fork at all.",
  body: [
    `You read about the hanging in the papers like everyone else, between a costume fitting and a curtain call. The men who went come back loud with it for a week, then the season swallows them. Your notices improve. Your billing grows.`,
    `Understand what you did and did not change: you skipped a spectacle, not a self. The convictions travel with you — the certainty that slavery is ordained, that abolitionists are the arsonists of the republic. History can absorb a missed train. Watch how easily the record closes back over this gap.`,
  ],
  modeled: [
    `Historians treat Charlestown as formative but not decisive; Booth's white-supremacist convictions predated it and persisted regardless. This branch therefore rejoins the record — an honest model of a non-load-bearing event.`,
  ],
  choices: [
    { t: "The season continues.", sub: "The record resumes its likeness.", d: { C: 4 }, go: "A2_PROMISE", rejoin: true },
  ],
},

A2_PROMISE: { act: 2, amb: "parlor", date: "Winter 1860–61", place: "The Booth table, Maryland and the road",
  title: "The Promise to Mother",
  kicker: "Act II, Scene 1 — secession splits the country; the family table goes first.",
  body: [
    `The Union breaks like ice in March. Your brother Edwin — the great Edwin, the family's genius — is for Lincoln and the Union. You are for the South, loudly, at every dinner, until Asia begs you both to stop. Maryland itself hangs between worlds, occupied, suspected, sullen.`,
    `Your mother extracts the promise with tears: you will not enlist. You give it. But a promise is a costume, and there are roles between soldier and civilian. The war will pay handsomely for a famous face that can cross any line in the country with a trunk nobody dares search.`,
  ],
  sourced: [
    `Mary Ann Booth's extracted promise that John would not soldier is recorded in Asia Booth Clarke's memoir, as are the family's political quarrels; Edwin voted for Lincoln.`,
    `Asia later wrote that John confided wartime activity to her — smuggling quinine south among it — and that he ranged the lines using his profession as passport.`,
  ],
  contested: [
    `The depth of Booth's Confederate service — courier, smuggler, agent, or self-dramatizing amateur — is genuinely disputed; the quinine claims rest chiefly on Asia's memoir.`,
  ],
  choices: [
    { t: "Keep the promise. Be only an actor.", sub: "Your war will be fought in greasepaint.", d: { C: 8, T: 5 }, go: "A2_STAR" },
    { t: "Keep the letter of it — and carry quinine south.", sub: "A star's trunks go unsearched.", d: { F: 8, $: 3 }, go: "A2_STAR" },
    { t: "Break it. Go south and enlist.", sub: "Throw the greasepaint in the Potomac.", d: { F: 10, C: -30, T: -20 }, go: "E_GRAY", diverge: "1861 — ENLISTED", lethal: true },
  ],
},

A2_STAR: { act: 2, amb: "theater", date: "1862–1863", place: "New York, Boston, Chicago, St. Louis, Washington",
  title: "The Handsomest Man in America",
  kicker: "Act II, Scene 2 — in which the war makes him rich and the mouth makes him trouble.",
  body: [
    `It happens fast. Richard the Third in New York, and the critics surrender. Twenty thousand dollars a year — a colonel's decade of pay — and women at the stage doors in every city, and your leaps and real swordfights leave older actors muttering that it is athletics, not art. Let them mutter. The houses are full.`,
    `But the mouth. In St. Louis in 1863 you say, where men can hear, that you wish the President and the whole damned government would go to hell. The provost arrests you. The price of the stage back is an oath of allegiance to the Union and a fine. The words are easy to say. You can taste them for months.`,
  ],
  sourced: [
    `Peak earnings around twenty thousand dollars a season and the athletic, fiery stage style are well documented.`,
    `The 1863 St. Louis arrest for treasonable language, the fine, and the compelled oath of allegiance are on the record, including the quoted wish.`,
  ],
  modeled: [
    `The taste of the oath is the play's invention; his resentment of it is a fair inference from everything after.`,
  ],
  choices: [
    { t: "Swallow the oath quietly. Protect the career.", sub: "An actor says words every night he does not mean.", d: { C: 5, F: 3 }, go: "A2_MARBLE" },
    { t: "Sign it sneering, and say so afterward in every parlor.", sub: "Let Washington hear what you think of its paper.", d: { F: 8, C: -3 }, go: "A2_MARBLE" },
  ],
},

A2_MARBLE: { act: 2, amb: "theater", date: "November 9, 1863", place: "Ford's Theatre, Washington City",
  title: "The Marble Heart",
  kicker: "Act II, Scene 3 — the President in the box; the gate this play turns on.",
  body: [
    `Tonight you play Raphael, the sculptor with the cold heart, and the house is good, and in the upper right-hand box — the very box, though no one alive knows it yet — sits Abraham Lincoln. Twice, witnesses will say, you deliver your bitterest lines straight up at him, close enough to touch, and twice the President takes it as theatre and applauds.`,
    `Afterward word comes around: the President enjoyed the performance and would be pleased to meet the actor. Here it is, then — the door history barely bothered to record because the man you were slammed it without thinking. The President of the United States is asking for you.`,
  ],
  sourced: [
    `Lincoln attended The Marble Heart at Ford's on November 9, 1863, seated in the box where he would be shot seventeen months later.`,
    `A companion of the President's party recalled Booth seeming to aim pointed lines at the box; accounts circulated that an invitation or compliment was conveyed and coldly declined.`,
  ],
  contested: [
    `The invitation story survives in secondhand recollection with varying detail; the often-repeated sneer Booth gave in refusing — that he would rather have the applause of a Black man — is attributed, not verbatim-certain.`,
  ],
  modeled: [
    `Everything beyond the refusal is counterfactual. The acceptance branch is this play's largest invention, and it is flagged as such at every step.`,
  ],
  choices: [
    { t: "Refuse, with a sneer you will be remembered for.", sub: "You want nothing from the tyrant but distance.", d: { F: 10, T: -6 }, go: "A2_RUIN" },
    { t: "Accept. Go and meet the man.", sub: "Vanity opens doors hatred has not yet locked.", d: { T: 8, F: -6, C: 4 }, go: "F1_REDROOM", diverge: "NOV 1863 — MET LINCOLN", req: m => m.F <= 55 || m.T >= 55, lockText: "The man you have built cannot open this door. His hatred answered before he could." },
  ],
},

F1_REDROOM: { act: 2, amb: "parlor", date: "November 1863 — counterfactual", place: "The Red Room, Executive Mansion",
  title: "The Storyteller",
  kicker: "Counterfactual, Scene 1 — what the door was hiding.",
  body: [
    `He is the ugliest great man you have ever seen and the room bends around him anyway. He pumps your hand like a farmer, says your Raphael froze his blood — and then, God help you, he quotes Macbeth. At length. Correctly. The tyrant of your pamphlets keeps Shakespeare the way other men keep whiskey, and his favorite play, he says, is the one about the man who murders a king and is eaten alive by it.`,
    `A small boy in a velvet suit invades the room and is not sent away. The President folds the child against his shoulder mid-sentence and keeps talking to you about Richard the Third. You came to study an enemy at close range. You are leaving with a problem instead: you have seen the man be human, and unseeing is harder work than hating.`,
  ],
  sourced: [
    `Lincoln's deep attachment to Macbeth is documented in his own 1863 letter to the actor James Hackett; his informality with visitors and with Tad are fixtures of the testimony of those who knew him.`,
  ],
  modeled: [
    `The meeting itself, every word of it, and Booth's reaction are invented. The model's honest caveat: proximity does not reliably cure ideology — so the next scene still offers you the hatred back.`,
  ],
  choices: [
    { t: "Let it work on you. Come back when asked.", sub: "The Favored Player.", d: { T: 12, F: -10, C: 5 }, go: "F2_SEASONS" },
    { t: "Perform the charm, pocket the access, keep the hate.", sub: "Even this could not stop some men.", d: { F: 8 }, go: "A2_RUIN" },
  ],
},

F2_SEASONS: { act: 2, amb: "parlor", date: "1864 – April 1865 — counterfactual", place: "Washington City",
  title: "Command Performances",
  kicker: "Counterfactual, Scene 2 — the dinner the player asked for.",
  body: [
    `It becomes a fixture of the capital's gossip: the rebel-mouthed tragedian and the rail-splitter President, trading Shakespeare across the soup. He likes you because you argue with him; the sycophants bore him to death. You like him because — you stop finishing that sentence. His secretaries despise you. Your Richmond friends stop writing. Every dinner costs you a little of the man you were building, and you keep accepting the invitations.`,
    `On the night Richmond falls he asks you, privately, what the South will need from him. You hear yourself say mercy before your politics can intercept it. He looks at you a long moment and says: then we agree, and it is the whole conference. Nine days later he goes to the theatre — a comedy, at Ford's — and comes home bored and alive, and complains gently to you afterward that the leading man was no Booth.`,
  ],
  modeled: [
    `Wholly invented, at the user's explicit request, and labeled fantasy-grade: nothing in the record suggests a friendship was likely. Its load-bearing truths are real, though — Lincoln did pardon liberally, did love actors, and did plan mercy for the South; those are the hinges the fantasy hangs on.`,
  ],
  choices: [
    { t: "Take your bow.", sub: "Ending — The Player and the President.", go: "E_FAVORED" },
  ],
},

A2_RUIN: { act: 2, amb: "parlor", date: "Spring – November 1864", place: "Pennsylvania oil country; Barnum's Hotel, Baltimore",
  title: "Black Gold, Black Mood",
  kicker: "Act II, Scene 4 — the career stalls, the money burns, the plot is born.",
  body: [
    `Your voice betrays you first — hoarse, failing, whole engagements cancelled — and so you chase the new fortune instead: oil. Allegheny acreage, partnerships, the certainty of a man who has never been wrong on a stage. By November you are out, six thousand dollars poorer, while Edwin plays a hundred nights of Hamlet in New York to worship you can hear from Baltimore.`,
    `And the South is dying. Atlanta has fallen; Lincoln is re-elected; the papers number the Confederate dead like inventory. In a room at Barnum's City Hotel you put it to two friends of your boyhood, Sam Arnold and Michael O'Laughlen, over wine and cigars: not murder — listen — abduction. Seize Lincoln, run him to Richmond, ransom him for every Confederate prisoner in the North. A play with one performance. You will finance it yourself.`,
  ],
  sourced: [
    `The vocal trouble and cancelled engagements of 1863–64, the Pennsylvania oil speculation, and the roughly six-thousand-dollar loss on withdrawal in November 1864 are documented.`,
    `The Barnum's Hotel meeting with Arnold and O'Laughlen in August 1864 launching the kidnapping scheme comes from Arnold's own confession and memoir.`,
    `That same month Booth drafted the letter he left sealed with Asia — his political testament. You will hear it in the next act.`,
  ],
  choices: [
    { t: "Recruit them. Build the thing.", sub: "Abduction, not murder. You keep saying it.", d: { F: 12, $: -10 }, go: "A3_CELL" },
    { t: "Let the wine talk tonight and do nothing after.", sub: "Watch the South die from a parlor chair.", d: { F: 5, C: -5, T: -5 }, go: "E_BYSTANDER", diverge: "1864 — NEVER CONSPIRED" },
  ],
},

/* ---------------- Act II endings ---------------- */

E_GRAY: { act: 6, amb: "dirge",
  ending: {
    name: "The Gray Supernumerary", kind: "counterfactual",
    paras: [
      `There is no scene for what becomes of you, because war does not write scenes for privates. The model is blunt: a twenty-three-year-old matinee idol with no fieldcraft, fed into the Army of Northern Virginia, is a casualty statistic with good hair. Perhaps typhoid in a winter camp. Perhaps a Minié ball at Sharpsburg, eight miles from where you were born. Perhaps — likeliest of all — desertion by 1864, and a long anonymous shame.`,
      `What the bullet, the fever, or the shame buys history: everything. No conspiracy. No Good Friday. Lincoln serves out the term that voters gave him. The Booth name belongs to Edwin alone, and the word assassin stays Latin a while longer.`,
    ],
    after: [
      `MODELED — Survival odds for a green 1861 enlistee through four years of the Virginia theater were poor; the branch's range of fates reflects actual attrition patterns, not a specific record.`,
      `SOURCED — His mother's extracted promise is the reason this never happened; Booth told Asia the promise shamed him, that he felt a coward for keeping it.`,
    ],
  },
},

E_BYSTANDER: { act: 6, amb: "dirge",
  ending: {
    name: "The Bystander", kind: "counterfactual",
    paras: [
      `You become the thing you feared most, which is ordinary. The voice half-recovers; the bookings half-return; the South finishes dying on schedule, at Appomattox, with no help and no hindrance from you. You drink more than you act. At dinners you deliver the same monologue about the lost cause until rooms learn to thin around you.`,
      `The hatred does not leave. Unspent, it curdles — a Maryland Lear, raging at a country that took your kingdom and never once noticed you were owed one. You die in some decade nobody will bother to record precisely, an actor remembered as Edwin's difficult brother. History forgives you by forgetting you, which you would have hated most of all.`,
    ],
    after: [
      `MODELED — The likeliest non-conspiracy Booth, per his biographers' portrait of the man's vanity and politics: not redemption, just inertia.`,
      `SOURCED — The April 1865 capital was full of men who hated Lincoln exactly as much and did nothing. The difference was never the hatred. It was the theatrical need to act it.`,
    ],
  },
},

E_FAVORED: { act: 6, amb: "dirge",
  ending: {
    name: "The Player and the President", kind: "counterfactual",
    paras: [
      `He lives. That is the whole ending, and it is enormous. No funeral train crawls west through the weeping towns; no military tribunal; no scaffold in the Arsenal yard for four people you never met in this timeline. Reconstruction is run by the man who wanted malice toward none, with all the brutal congressional fights that wanting it would still have cost him.`,
      `And you? You grow old as a court curiosity — the secessionist the President kept, proof of his vanity or his genius, depending on the newspaper. Some nights, alone with the old letters you wrote in 1864 and never sent, you read your own handwriting like a stranger's confession and burn one page at a time. The man in those pages was certain. You have traded certainty for dinners, and you are never entirely sure it was a fair price. That doubt is the most human thing this play can give you.`,
    ],
    after: [
      `MODELED, FANTASY-GRADE — Built on one real hinge (the November 9, 1863 performance and reported invitation) and the user's own commission: the dinner timeline. Flagged accordingly.`,
      `MODELED — A surviving Lincoln does not guarantee a gentle Reconstruction; the same Congress, the same South, the same wounds. Historians split on how much one man's mercy could have bought. This play refuses to promise utopia.`,
      `SOURCED — Lincoln saw Booth act and admired the performance. The door in this branch was, for one November evening, actually ajar.`,
    ],
  },
},

/* ============== ACT III — THE CONSPIRACY ============== */

A3_CELL: { act: 3, amb: "parlor", date: "Autumn 1864 – February 1865", place: "541 H Street; Montreal; the National Hotel",
  title: "The Company He Keeps",
  kicker: "Act III, Scene 1 — a star assembles a supporting cast.",
  body: [
    `You cast the plot the way you would cast a melodrama. John Surratt, Confederate courier, who knows every crossing in lower Maryland; his mother Mary keeps the H Street boardinghouse where the players gather. Lewis Powell, a Mosby ranger with a cracked skull and a child's devotion, who would walk into fire if you pointed. George Atzerodt, a Port Tobacco boatman who can ferry anything across the Potomac. Davy Herold, a pharmacy clerk who hunts the lower counties and worships actors. You pay for all of it — horses, rooms, weapons — out of a fortune the oil fields already bled.`,
    `In October you spend ten days in Montreal among Confederate operatives and come home with a bank draft and a cipher you never quite learn to use. And you leave with Asia, sealed, your true confession — the testament of everything you believe, in your own hand, for the world to read after.`,
  ],
  quote: { t: "This country was formed for the white, not for the black man.", a: "Booth, the 'To Whom It May Concern' letter, 1864, left sealed with his sister", tag: "sourced" },
  sourced: [
    `The cell's composition, Mary Surratt's boardinghouse, Booth's personal bankrolling, and the October 1864 Montreal stay among Confederate agents are documented.`,
    `The 1864 letter survives; its sentence on race, quoted verbatim above, is the plainest statement of motive that exists. His cause was white supremacy. He said so in ink.`,
  ],
  contested: [
    `Whether the Confederate Secret Service directed, encouraged, or merely tolerated the scheme is a live historiographical fight; most biographers stop at proven contact.`,
  ],
  choices: [
    { t: "March 4 approaches. Take Lucy's pass to the Inauguration.", sub: "Know thy enemy at the distance of a railing.", d: { F: 4 }, go: "A3_INAUG" },
  ],
},

A3_INAUG: { act: 3, amb: "theater", date: "March 4, 1865", place: "East Portico, the Capitol",
  title: "An Excellent Chance",
  kicker: "Act III, Scene 2 — closer to the President than his own guard.",
  body: [
    `You stand in the privileged crowd above the platform — admitted on a pass from Lucy Hale, the abolitionist senator's daughter who wears your ring in secret, God's own joke at your expense. Below, hatless in the raw wind, Lincoln gives the strangest victory speech ever spoken: malice toward none, charity for all, the war as God's judgment on the whole nation, North and South alike, for the offense of slavery.`,
    `He is perhaps forty feet away. The thought arrives whole, the way a line arrives when you have rehearsed it without admitting it: how easy. One rush, one blade. Lucy's hand is on your arm. The crowd presses. The moment holds you out over its edge and asks.`,
  ],
  quote: { t: "What an excellent chance I had to kill the President, if I had wished, on inauguration day!", a: "Booth to the actor Samuel Chester, weeks later — Chester's sworn testimony", tag: "sourced" },
  sourced: [
    `Booth attended the second inauguration on a pass obtained through Lucy Hale; photographs of the ceremony show him in the crowd above the platform.`,
    `The secret engagement is established; Lucy's photograph was one of five found on his body at death.`,
  ],
  modeled: [
    `The lunge option stages what every account says could not have succeeded — and lets you prove it.`,
  ],
  choices: [
    { t: "Hold. The abduction is the plan.", sub: "A kidnapping needs its star alive.", d: { F: 5 }, go: "A3_CAMPBELL" },
    { t: "Look at Lucy instead, a long moment.", sub: "There is another life standing right beside you.", d: { T: 8 }, go: "A3_CAMPBELL" },
    { t: "Rush the railing now, blade out.", sub: "End it here, in front of the world.", d: { F: 15 }, go: "E_PORTICO", diverge: "MAR 4 — THE LUNGE", lethal: true },
  ],
},

A3_CAMPBELL: { act: 3, amb: "night", date: "March 17, 1865", place: "Seventh Street road, near Campbell Hospital",
  title: "The Empty Road",
  kicker: "Act III, Scene 3 — six armed men and a carriage that never comes.",
  body: [
    `This is the day. Word is the President rides out this afternoon, lightly escorted, to a soldiers' benefit at Campbell Hospital. Six of you wait mounted along the Seventh Street road with rope, irons, and a relay of horses mapped to the Potomac. Every wheel-rattle on the gravel is the future arriving.`,
    `It never arrives. Lincoln changed his plans — he is back in the city at the National Hotel, your own hotel, presenting a captured battle flag to an Indiana regiment. The plot dissolves on the road in recrimination. Within days Arnold and O'Laughlen are done with you; Surratt drifts back to courier work. History's verdict on your grand abduction, delivered without a shot: farce.`,
  ],
  sourced: [
    `The March 17 ambush attempt and Lincoln's schedule change to the flag presentation are documented; the conspiracy's fracture afterward comes from Arnold's and O'Laughlen's statements.`,
  ],
  modeled: [
    `The seized-carriage branch plays out the abduction historians uniformly judge unworkable: a six-foot-four, physically powerful President; a city wired with telegraph and stiff with cavalry; a Confederacy too collapsed to receive or ransom him.`,
  ],
  choices: [
    { t: "Let the day fail as it failed.", sub: "Stand in the road with your rope and your farce.", d: { F: 8, $: -5 }, go: "A3_FALLS" },
    { t: "COUNTERFACTUAL — the carriage comes. Take him.", sub: "Play the abduction to its end.", d: { F: 10 }, go: "K1_GRAB", diverge: "MAR 17 — THE ABDUCTION" },
  ],
},

K1_GRAB: { act: 3, amb: "pulse", date: "March 17, 1865 — counterfactual", place: "Seventh Street road, then everywhere",
  title: "The Seized President",
  kicker: "Counterfactual — the plan meets the man.",
  body: [
    `It goes wrong inside ninety seconds, because of course it does. The coachman whips up at the sight of masks; Powell drags him down; and then the carriage door opens from inside and the President of the United States steps out swinging. He is fifty-six and he fights like the flatboat wrestler he was, and it takes three of you to pinion a man you cannot afford to bruise, while Atzerodt loses the relay horses and a hospital orderly runs shouting for the picket line.`,
    `You make four miles. The telegraph makes four hundred. Every bridge, ford, and ferry from Georgetown to Point Lookout closes by dusk, and the Confederacy you meant to ransom him to cannot feed its own capital — Richmond has eighteen days to live. In a tobacco barn near T.B. the cavalry finds you, and there is shooting, and the President walks out of it with a sprained wrist, having talked Davy Herold into surrendering through the wall.`,
  ],
  modeled: [
    `Every beat is modeled, each on a sourced hinge: Lincoln's documented physical strength; the telegraph-and-cavalry net that in reality closed on Booth within hours; the Confederacy's terminal logistics in March 1865.`,
  ],
  choices: [
    { t: "Face what follows.", sub: "Ending — Treason's Carnival.", go: "E_KIDNAP" },
  ],
},

A3_FALLS: { act: 3, amb: "parlor", date: "April 3 – 10, 1865", place: "Washington City, illuminated",
  title: "The City of Lights",
  kicker: "Act III, Scene 4 — Richmond falls; Lee surrenders; the capital sings.",
  body: [
    `Richmond falls on the third and Washington goes up in candles — every window lit, bands in the streets, strangers weeping on strangers. On the ninth Lee surrenders, and the city does it again, louder. You move through the jubilee like a man at the wrong funeral, drinking brandy in quantities that frighten barkeeps, telling anyone who will listen that the war is not over while one army still stands.`,
    `Lucy is leaving. Her father is appointed minister to Spain; the family sails within months, and she wants your future joined to hers — marry, tour the European houses, let America burn down behind you. There is a ship in this choice, an actual ship, and a life on the other side of it.`,
  ],
  sourced: [
    `The fall of Richmond, the surrender, the grand illuminations, Booth's heavy drinking that week, and his insistence that the war was unfinished are all witnessed.`,
    `Senator Hale's appointment to Spain and the family's planned departure are fact; that Lucy hoped Booth's future lay with hers is the family tradition.`,
  ],
  choices: [
    { t: "Stay. The last act is not written.", sub: "Something is owed and someone must pay it.", d: { F: 10, T: -8 }, go: "A3_SPEECH" },
    { t: "Book passage. Follow Lucy to Spain.", sub: "Let the curtain fall on someone else.", d: { T: 10, F: -5 }, go: "E_EXILE", diverge: "APR 1865 — SAILED FOR SPAIN", req: m => m.T >= 45, lockText: "Barred. Too few hands still hold this man. There is nowhere left to sail from." },
  ],
},

A3_SPEECH: { act: 3, amb: "night", date: "April 11, 1865", place: "The White House lawn, in rain",
  title: "The Last Speech",
  kicker: "Act III, Scene 5 — the night the kidnapper becomes the killer.",
  body: [
    `He appears at the window above the door, reading by candlelight to a sodden, joyful crowd — and it is not a victory speech. It is policy. Reconstruction. Louisiana. And then the sentence that ends the world: the elective franchise, he says, should be conferred on the colored man — the very intelligent, and those who served our cause as soldiers.`,
    `Beside you stand Powell and Herold. Witnesses will remember what you said; the wording survives in slightly different forms, all ending in the vow. Ten months of plotting collapse into a single new shape, and the shape has a date on it, though you do not know it yet: three days away.`,
  ],
  quote: { t: "That means n——— citizenship. Now, by God, I'll put him through. That is the last speech he will ever make.", a: "Booth on the lawn, April 11 — per Louis Weichmann's testimony and Powell's account; wording varies, redacted as museums print it", tag: "sourced" },
  sourced: [
    `Lincoln's April 11 speech endorsing limited Black suffrage is in his collected works; Booth's presence with Powell and Herold and the vow come from Weichmann and Powell.`,
    `Several accounts have Booth urging Powell to shoot Lincoln at the window then and there; Powell refused.`,
  ],
  choices: [
    { t: "Make the vow.", sub: "The kidnapping is dead. Something worse is born.", d: { F: 18, T: -10 }, go: "A4_NOON" },
    { t: "Urge Powell to fire now. Tonight.", sub: "He refuses, as he refused in fact. The vow is yours alone.", d: { F: 14 }, go: "A4_NOON" },
    { t: "Turn away into the rain and walk.", sub: "Hear the words and refuse the shape they make.", d: { T: 6, F: -4 }, set: { mercySeed: true }, go: "A4_NOON", req: m => m.T >= 60, lockText: "Barred. Nothing tethers this man strongly enough to turn him in the rain." },
  ],
},

/* ============== ACT IV — THE FOURTEENTH ============== */

A4_NOON: { act: 4, amb: "theater", date: "Good Friday, April 14, 1865 — noon", place: "Ford's Theatre, Tenth Street",
  title: "The Day Hands Itself to You",
  kicker: "Act IV, Scene 1 — a man picks up his mail and is handed a murder.",
  body: [
    `You stop at Ford's for your letters — the theatre is your post office, your club, your second home; every stagehand knows your step. And Harry Ford, grinning, hands you the day: the President and General Grant will attend tonight's performance of Our American Cousin. The state box. Your box, in the sense that matters — you have played this house, you know its passages blind: the alley, the stairs, the angle of the door behind the dress circle.`,
    `Understand what the afternoon becomes from this sentence onward: rehearsal. A bay mare hired from Pumphrey's stable. A wooden bar fitted to brace the passage door. The whole apparatus of the night assembled in daylight by a man everyone smiles at. Or — there are trains north every afternoon. Edwin is in Boston. There is a telegraph office two blocks away that delivers to the War Department. The day is handed to you, but the hands are still yours.`,
  ],
  sourced: [
    `Booth learned of the Lincolns' attendance while collecting mail at Ford's around midday; the hired bay mare and his afternoon preparation of the box passage are established at trial.`,
    `Grant begged off that afternoon — Julia Grant could not abide Mary Lincoln — and Major Henry Rathbone and Clara Harris took the Grants' places.`,
  ],
  contested: [
    `Whether Booth himself bored the peephole in the box door, and exactly when the bar's mortise was cut, remain argued; the theatre's own staff gave conflicting accounts.`,
  ],
  choices: [
    { t: "Assemble the night.", sub: "Mare, bar, brandy, deringer.", d: { F: 10 }, go: "A4_HERNDON" },
    { t: "Take the afternoon train to Edwin in Boston.", sub: "Put a brother between yourself and the act.", d: { T: 10, F: -8 }, go: "E_BROTHER", diverge: "APR 14 — WENT TO BOSTON", req: m => m.T >= 50 || m.mercySeed, lockText: "Barred. He burned the bridge to Edwin a scene at a time, and this is the hour he needed it." },
    { t: "Send an unsigned warning to the War Department.", sub: "Betray the plot without surrendering the plotter.", d: { T: 6, F: -6 }, go: "E_ANON", diverge: "APR 14 — THE WARNING", req: m => m.mercySeed || m.T >= 60, lockText: "Barred. The man you have built does not warn his enemies. He addresses posterity." },
  ],
},

A4_HERNDON: { act: 4, amb: "parlor", date: "April 14, 1865 — 8:00 P.M.", place: "Herndon House, Ninth and F",
  title: "The Casting Call",
  kicker: "Act IV, Scene 2 — three heads of government in one hour.",
  body: [
    `In Powell's rented room you deal the night like cards. Powell takes Seward — the Secretary of State, bedridden from a carriage wreck, a sick man in a sick room; Herold will guide him out of the city after. Atzerodt goes gray when you hand him the Vice President. He enlisted to ferry a kidnapped man across a river, he says; he will not murder. You tell him he is in too deep to choose — that he hangs with the rest either way. Ten-fifteen, by every watch in the room. The republic decapitated in a single scene-change.`,
    `It is the purest expression of how you think: not a murder but a production, with principals, cues, and a curtain time. One mercy is still available to you here, and only here — the size of the cast.`,
  ],
  sourced: [
    `The Herndon House meeting near 8 P.M., the assignments, Atzerodt's refusal and Booth's in-too-deep coercion come from Atzerodt's confessions and trial testimony.`,
    `In the event: Powell maimed Seward and wounded four others in the house but killed no one; Atzerodt drank around the Kirkwood bar and fled. The tripled plot achieved one death — and it was enough.`,
  ],
  choices: [
    { t: "All three. Hold them to it.", sub: "A government, not a man.", d: { F: 8 }, go: "A4_BOX" },
    { t: "Lincoln only. Release the others from their errands.", sub: "One target. One damnation. Yours.", d: { F: 4, T: 2 }, set: { spared: true }, go: "A4_BOX" },
  ],
},

A4_BOX: { act: 4, amb: "theater", date: "April 14, 1865 — 10:11 P.M.", place: "The passage behind the state box",
  title: "The Door",
  kicker: "Act IV, Scene 3 — the hinge of the American century is a pine door.",
  body: [
    `Brandy at Taltavull's next door; the lobby; the stairs; the dress circle; your card to the President's footman Charles Forbes — and the door admits you, because you are John Wilkes Booth and every door in this building always has. The policeman who should hold this passage is not at his post and will never adequately explain it. You set the wooden bar. Through the inner door comes Harry Hawk's voice, alone onstage now, climbing toward the biggest laugh in the play — the sockdologizing line — the laugh you chose hours ago to swallow a pistol shot.`,
    `In your pocket: a single-shot deringer the size of your palm, and a knife. Through the gap: the back of a head you have hated into an abstraction; Mary Lincoln's hand resting on her husband's arm; and the man himself laughing — not the tyrant of the pamphlets, just a tired man at a comedy holding his wife's hand, three days past the rain-soaked window, four years and two days past the first gun at Sumter. The laugh begins to build beneath you like a wave.`,
  ],
  sourced: [
    `The Star Saloon brandy, the card to Forbes, the prepared bar, officer John Parker's absence, the single-shot deringer, the timed laugh line, and the Lincolns hand in hand are reconstructed from eyewitness and trial testimony.`,
  ],
  contested: [
    `Why Parker was absent — better view, the saloon, ordinary slackness — was never resolved; he was charged and quietly cleared.`,
  ],
  modeled: [
    `What the man at the door felt is unknowable; the play gives him a wave and a choice. Whether the second option is even open to you depends on every choice since 1859. That is the design, and the argument.`,
  ],
  choices: [
    { t: "Fire.", sub: "The record.", d: { F: 10 }, go: "A4_SHOT", lethal: true },
    { t: "Lower the pistol. Leave by the alley.", sub: "Let the laugh land. Let the man live. Walk.", d: { T: 10, F: -15 }, go: "E_UNFIRED", diverge: "10:14 P.M. — THE UNFIRED SHOT", req: m => m.mercySeed || m.T >= 55 || m.F <= 70, lockText: "Barred. You sealed this door yourself, vow by vow, scene by scene. No one is left inside the man to lower the arm." },
    { t: "Throw the door open and DECLAIM.", sub: "No weapon. Denounce the tyrant to his face, mid-laugh, in your best voice.", d: { F: 5, C: 5 }, go: "E_MADSCENE", diverge: "APR 14 — THE MAD SCENE" },
  ],
},

A4_SHOT: { act: 4, amb: "pulse", date: "April 14, 1865 — 10:15 P.M.", place: "The state box; the stage; the alley",
  title: "Sic Semper",
  kicker: "Act IV, Scene 4 — after the trigger, the play stops offering choices. That is the point.",
  body: [
    `One shot, behind the left ear, inside the laugh. The box becomes a struggle of shadows — Major Rathbone lunges and you open his arm to the bone with the knife — and then you are over the rail, eleven feet of air, and the spur catches the Treasury flag draped below and the landing goes wrong: a crack in the left leg, low, above the ankle. Fifteen hundred people watch you limp to center stage — your stage, boards you have owned — raise the knife, and deliver the last line you will ever speak to a full house: Sic semper tyrannis. A few in the audience, knowing you, think for one suspended second that it is part of the play.`,
    `Then Mary Lincoln's scream tears the ceiling off the world, and the house becomes an animal, and you are through the wings, slashing at the orchestra leader in the passage, out the back door to the alley where a boy called Peanuts holds the mare — and gone, hoofbeats on Tenth Street, while behind you the doctors in the box are already learning that the wound has no exit and no hope. Notice what has happened to this play: your meters remain, but the choices are gone. They do not come back for some time. The act has used you up. From here, for days, you are only carried.`,
  ],
  sourced: [
    `The shot during the laugh line, Rathbone's terrible knife wound, the leap, the flag-snagged spur, Sic semper tyrannis (a minority of witnesses also heard The South is avenged), and Peanuts Burroughs holding the mare are the consolidated eyewitness record.`,
    `Lincoln never regained consciousness; he died at 7:22 the next morning in the Petersen house across the street, the bed too short for him.`,
  ],
  contested: [
    `The broken left fibula: tradition blames the leap; Michael Kauffman's American Brutus argues it happened hours later when the mare fell on the Maryland road. The play stages the tradition and flags the fight.`,
  ],
  choices: [
    { t: "Ride.", sub: "South, into lower Maryland, on a breaking leg.", d: { F: 5, H: 55 }, go: "A5_BRIDGE" },
  ],
},

/* ============== ENDINGS — ACTS III & IV ============== */

E_PORTICO: { act: 6, amb: "dirge",
  ending: {
    name: "The Portico Madman", kind: "counterfactual",
    paras: [
      `You do not reach him. You do not come within twenty feet of reaching him. A provost guard's elbow, a senator's walking stick, the hydraulic crush of a crowd — and then you are on the marble with four men kneeling on your spine while the President, who barely registered the scuffle, finishes the greatest speech in American history forty feet away, with malice toward none.`,
      `A military commission hangs you inside two months, a footnote with famous hair. Lincoln lives. And here is the perfect cruelty of this branch: the act you actually committed three weeks later required everything this lunge lacked — a stage you controlled, a door that knew you, a single shot in the dark. Booth was never an impulse. He was a production. You have just proven it by dying as the impulse.`,
    ],
    after: [
      `MODELED — on sourced hinges: the documented crowd and guard at the portico, and Booth's own retrospective boast, which historians read as fantasy.`,
      `SOURCED — the real Booth made the calculation you just failed: he held, went home, and described his excellent chance to Chester like a man reviewing a missed cue.`,
    ],
  },
},

E_KIDNAP: { act: 6, amb: "dirge",
  ending: {
    name: "Treason's Carnival", kind: "counterfactual",
    paras: [
      `The trial is the fastest in American memory and the verdict was never in doubt: you tried to steal the President of the United States in wartime, and a trooper died in the barn taking you. They hang you in May at the Old Arsenal, Powell beside you, Atzerodt weeping, while John Surratt runs for Canada. Mary Surratt, in this timeline, sees the courtroom only as a witness — her boardinghouse hosted a kidnapping, not a murder, and even a military commission cannot stretch that to a gallows. Probably.`,
      `And Lincoln, wrist in a sling, serves out his term. He pardons two of your couriers personally, because of course he does. The abduction becomes the war's strangest comic-opera footnote — Treason's Carnival, one paper christens it — and its lasting effect is the one you would have hated most: it makes the President more beloved, more guarded, and more alive.`,
    ],
    after: [
      `MODELED — the abduction's failure is the consensus of every serious study; the legal outcomes mirror the real 1865 commission's behavior, minus the murder that made it merciless.`,
      `MODELED, honestly uncertain — whether Mary Surratt escapes all charges here is a coin historians would still argue over; the play shows the gentler face and flags it.`,
      `SOURCED — Davy Herold really was the kind of boy who could be talked out of a barn. He proved it on April 26.`,
    ],
  },
},

E_EXILE: { act: 6, amb: "dirge",
  ending: {
    name: "The Spanish Exile", kind: "counterfactual",
    paras: [
      `The crossing is fourteen days and the hatred does not survive salt air intact. In Madrid you are exotic twice over — the American tragedian, the senator's almost-son-in-law — and the legation dinners applaud your Shakespeare in a country that has never heard of Maryland. News from home arrives weeks stale and curiously small: Johnston surrendered; the armies dissolved; the thing finished, entirely, without you.`,
      `You and Lucy marry, or quarrel and do not — the model honestly cannot say; the man carried his weather with him, and Spain has no theater large enough for a grievance that size. What it can say: an ocean is the one accomplice that never failed anyone. Three thousand miles stand between your worst night and the door it needed, and the door stays shut, and a tired man in Washington grows old enough to watch his son graduate from Harvard.`,
    ],
    after: [
      `MODELED — built on the sourced facts of the Hales' Spanish appointment and the secret engagement; everything in Madrid is invention.`,
      `SOURCED — Booth's intimates testified he raged that week that he had thrown away fortune and career for nothing and someone must answer for it. Distance was the one cure nobody around him could prescribe.`,
    ],
  },
},

E_BROTHER: { act: 6, amb: "dirge",
  ending: {
    name: "The Brother's Door", kind: "counterfactual",
    paras: [
      `Edwin opens the door in Boston and knows in one look — he has read your faces since the nursery, and this one frightens him. What follows, the model can only stage in two drafts. In the first, you confess the kidnapping cell, and he does the unforgivable, correct thing: wires a lawyer, then the War Department, and stands gray as ash in the hall while you call him Judas. You serve your years among the Dry Tortugas mosquitoes with the men you recruited, and the name Booth is saved and damned by halves.`,
      `In the second draft he hides you, because he is your brother, and spends April 15 reading a newspaper in which the President attends a comedy and goes home bored and alive — never learning how close the world came. In both drafts one fact holds, and it is the fact this branch exists to state: Edwin Booth, the Union man you sneered at across a decade of dinners, was a door out of this. He always was. The record's Booth chose a theater instead, and Edwin spent the rest of a long, famous life refusing to speak his brother's name.`,
    ],
    after: [
      `SOURCED — Edwin's Unionism, the brothers' political estrangement, and his lifelong public silence on John are documented. So is this: in 1864 or early 1865, on a crowded Jersey City platform, Edwin Booth hauled to safety a young man who had slipped between a moving train and the platform edge. The young man was Robert Todd Lincoln, the President's son. He recognized the famous actor at once; Edwin learned only later whom he had saved.`,
      `MODELED — both drafts; whether an abandoned kidnapping could even be charged in April 1865 is murky law, and the prison years are a placed marker, not a finding.`,
    ],
  },
},

E_ANON: { act: 6, amb: "dirge",
  ending: {
    name: "The Anonymous Hand", kind: "counterfactual",
    paras: [
      `Your note is one of dozens — that is the first thing the model owes you. Stanton's War Department swam in threats, and Lincoln kept a packet of them in a pigeonhole he had labeled Assassination, eighty-some strong, and went to the theater anyway, because a President who cannot be seen is no President — his position, more or less, to everyone who begged him to stop walking around alone. But specificity is rare currency, and your note names the box, the hour, the play.`,
      `So: soldiers at Ford's who did not exist on the real night; a passage door that is, for once, actually guarded; a state box that holds, behind the President, a major with orders. Whether you go anyway, deringer in pocket, and die on the stairs — or stand across Tenth Street watching lamplight and bayonets where your future used to be — depends on which Booth walked out of your first three acts. The play declines to choose for you. It notes only this: the warning was available every single day, and it cost nothing but the self.`,
    ],
    after: [
      `SOURCED — the pigeonhole of threat letters and Lincoln's fatalism about protection are well documented, as is the near-total absence of presidential security culture in 1865.`,
      `MODELED — the guarded box and both closing images. The Secret Service authorized in Lincoln's final days protected currency, not Presidents, for another thirty-six years.`,
    ],
  },
},

E_UNFIRED: { act: 6, amb: "dirge",
  ending: {
    name: "The Unfired Shot", kind: "counterfactual",
    paras: [
      `The laugh lands. It is, the house would have agreed, a very good laugh. You are in the alley before it dies, on the mare before the next scene, riding nowhere in particular with a loaded deringer and the strangest sensation of your life: the future, unassigned. The plot unravels anyway — plots of drunks and boarders always do. Atzerodt talks in a tavern inside a month; Weichmann was half an informant already; and by summer the kidnapping conspiracy surfaces in the papers as a grotesque curiosity. You are tried among your supporting cast, serve your years at Fort Jefferson where the mosquitoes do not respect billing, and come out gray at thirty-one to find the world has, unforgivably, moved on.`,
      `Lincoln's second term is the great counterfactual, and the play will not insult you with utopia: the same Radical Congress, the same prostrate South, the same fury over the freedmen's future — but managed by the one man with the standing and the malice-toward-none to manage it, instead of by Andrew Johnson, who in the record set fire to every bridge Lincoln had built. Somewhere in the 1880s an old actor is pointed out on a Baltimore street: that one, there — famous for one bad night he did not have. No one can quite recall the details. That is the entire victory, and it is enormous.`,
    ],
    after: [
      `SOURCED — Atzerodt's loose mouth and Weichmann's suspicions are matters of record; both became the government's evidence within days in the real timeline.`,
      `MODELED — the charges and sentence; conspiracy to abduct sat in genuinely gray law. Threatening a President was not even a federal crime until 1917.`,
      `MODELED, honestly split — historians genuinely disagree on how much a surviving Lincoln changes Reconstruction; this ending shows the moderate case and declines the utopian one.`,
    ],
  },
},

E_MADSCENE: { act: 6, amb: "dirge",
  ending: {
    name: "The Mad Scene", kind: "counterfactual",
    paras: [
      `You get eleven words out — Thus speaks Maryland to the tyrant — before Major Rathbone, a large man three feet away whom your plan always somehow forgot, folds you in half over the balustrade. The house roars, certain this is the play; Harry Hawk, the only man onstage, will swear he thought it was a drunk colleague's prank until the soldiers came down the aisle. You are carried out upside down, declaiming, to the biggest laugh of the evening — and it is at you.`,
      `What follows is the cruelest fate this play can model for a vain man: not a scaffold but a joke. No statute yet exists against threatening a President, so the charges dissolve into disorderly conduct and a cell at the Old Capitol while detectives pull the kidnapping plot apart thread by thread — that part costs you prison years in the end. The career is annihilated not by infamy but by ridicule; managers will not touch a man audiences snicker at. And in the Executive Mansion, by every account of his humor the model can draw on, a tired President tells the story at dinner, beautifully, for weeks.`,
    ],
    after: [
      `SOURCED — Rathbone's presence, strength, and instant ferocity are proven by what he did in the record with a knife in his arm; Hawk's it-must-be-the-play confusion is drawn from his real first reaction to the leap.`,
      `MODELED — everything after the balustrade; the legal vacuum is real (no federal threat statute until 1917), and the conspiracy charges are the same gray law as the Unfired Shot.`,
    ],
  },
},

/* ============== ACT V — THE MANHUNT ============== */

A5_BRIDGE: { act: 5, amb: "night", date: "April 14–15, 1865 — toward midnight", place: "Navy Yard Bridge; Surrattsville",
  title: "The Sergeant and the Tavern",
  kicker: "Act V, Scene 1 — twelve days begin with one astonishing answer.",
  body: fl => [
    `The Navy Yard Bridge is closed to traffic after nine. Sergeant Silas T. Cobb steps into the lantern light and asks who you are, and you — the most wanted man in the hemisphere as of forty minutes ago, though neither of you knows the telegraph is already screaming — give him the truth. Booth, you say. Of Charles County. The war is ending; the rules are slack; he waves the famous name through into Maryland dark. Herold talks his way across minutes behind you.`,
    fl && fl.spared
      ? `Midnight at the Surrattsville tavern: Lloyd, half drunk, hands down the hidden carbines and field glasses. The leg will not bear a long gun; Herold takes one. You drink from the bottle in the saddle and tell Lloyd, because you cannot help yourself, because there has never been a performance without a notice: I am pretty certain that we have assassinated the President. Then south, the broken bone grinding at every stride.`
      : `Midnight at the Surrattsville tavern: Lloyd, half drunk, hands down the hidden carbines and field glasses. The leg will not bear a long gun; Herold takes one. You drink from the bottle in the saddle and tell Lloyd, because you cannot help yourself, because there has never been a performance without a notice: I am pretty certain that we have assassinated the President and Secretary Seward. Then south, the broken bone grinding at every stride.`,
  ],
  sourced: [
    `Cobb's testimony: Booth gave his real name at the bridge and was passed; Herold crossed soon after under an alias.`,
    `John Lloyd's testimony supplies the carbines, the whiskey, and the boast, quoted nearly verbatim in the scene.`,
  ],
  modeled: [
    `If you released Powell earlier, the boast shrinks to match your timeline — the play's one running ripple from that mercy.`,
  ],
  choices: [
    { t: "Ride for Dr. Mudd's. The leg is screaming.", sub: "Thirty miles on a cracked fibula.", d: { H: 5 }, go: "A5_MUDD" },
  ],
},

A5_MUDD: { act: 5, amb: "night", date: "April 15, 1865 — 4 A.M. to dusk", place: "Dr. Samuel Mudd's farm, Charles County",
  title: "The Splint",
  kicker: "Act V, Scene 2 — medicine, a razor, and a question that will follow a doctor to the Dry Tortugas.",
  body: [
    `Four in the morning. Mudd cuts the boot away — your initials inked inside it, evidence you are too pain-blind to think of — splints the leg with pasteboard, puts you in an upstairs bed. His man builds you a crude crutch. You shave the mustache with the doctor's razor. By afternoon Mudd has ridden into Bryantown for supplies and found it full of cavalry and the name Booth, and whatever he knew or did not know before, he knows now, and says nothing to the soldiers.`,
    `At dusk you go, into the Zekiah Swamp, lost almost at once, until a tobacco farmer named Oswell Swann — a free Black man, the bitterest of the night's many ironies, paid to save the white supremacist from the mud — leads you through to Samuel Cox's door.`,
  ],
  sourced: [
    `The 4 A.M. arrival, the splint, the handmade crutch, the shaved mustache, Mudd's Bryantown trip among the cavalry, and Oswell Swann's paid guidance to Cox are testimony and confession.`,
  ],
  contested: [
    `Mudd's foreknowledge is the case's oldest fight: he had met Booth at least twice in late 1864, which he concealed; whether concealment equals conspiracy split the commission then and splits historians now.`,
  ],
  choices: [
    { t: "Rest hidden until dark, as he orders.", sub: "Patience, in a county filling with cavalry.", d: { H: 5 }, go: "A5_THICKET" },
    { t: "Push out at first light against advice.", sub: "Movement feels like safety. It is not.", d: { H: 12, T: -2 }, go: "A5_THICKET" },
  ],
},

A5_THICKET: { act: 5, amb: "night", date: "April 16 – 20, 1865", place: "A pine thicket near Rich Hill, Maryland",
  title: "The Reviews",
  kicker: "Act V, Scene 3 — five days in the cold with the newspapers.",
  body: [
    `Cox dares not house you; his man Thomas Jones, a Confederate signal agent with a face like riverbank clay, hides you in a pine thicket and comes once a day with food and the papers you beg for. The papers are the wound that will not splint. You expected the North's howl. You did not expect the South. Richmond papers, Copperhead papers, men who spent four years calling Lincoln a tyrant in print — all of them recoil from you. The hero's welcome you rode toward does not exist anywhere on the continent.`,
    `So you do the only thing you have ever done with an audience that turns: you write your own notice. In a little memorandum book, by daylight through the pines, the most self-revealing document of the whole affair takes shape — grandiosity and despair alternating line by line, Brutus and Cain in the same cramped hand.`,
  ],
  quote: { t: "After being hunted like a dog through swamps, woods... with every man's hand against me, I am here in despair. And why; For doing what Brutus was honored for... I am abandoned, with the curse of Cain upon me.", a: "Booth's pocket diary, written in hiding — verbatim, lightly elided", tag: "sourced" },
  sourced: [
    `Jones's five days of food and newspapers, the horses disposed of in the swamp, and the diary's composition in the thicket are from Jones's own later memoir and the recovered diary.`,
    `A second entry insists the country owed her troubles to Lincoln and that God simply made Booth the instrument of his punishment — megalomania surviving even the reviews.`,
  ],
  contested: [
    `The diary reached the War Department with dozens of leaves missing — fuel for a century and a half of conspiracy theory; mundane explanations (Booth used pages for notes) fit the evidence at least as well.`,
  ],
  choices: [
    { t: "Keep writing. Posterity is the last theater left.", sub: "Feed the book your defense.", d: { F: 4 }, go: "A5_RIVER" },
    { t: "Burn the book in the night fire.", sub: "Deny them the inside of your head.", d: { F: 2, H: -2 }, go: "A5_RIVER" },
  ],
},

A5_RIVER: { act: 5, amb: "river", date: "Night of April 20–21, 1865", place: "Dent's Meadow, the Potomac shore",
  title: "The Black Water",
  kicker: "Act V, Scene 4 — a skiff, a candle, a compass, and a mile of patrolled river.",
  body: [
    `Jones walks you down the bluff on the crutch, settles you in the stern of a flat-bottomed skiff with a compass and a candle, names the mouth of Machodoc Creek on the far Virginia shore, and pushes you onto the widest mile of your life. Federal gunboats work this water; their lights swing like slow scythes. Herold rows. The current is a liar and the night is a bag.`,
    `Past midpoint the lights come close enough to hear engine-thrum across the water. The river offers you the night's one true gamble.`,
  ],
  sourced: [
    `Jones's shoreline send-off, the skiff, candle and compass, and the patrolled river are from his memoir and naval records.`,
  ],
  choices: [
    { t: "Drop low, hug the Maryland dark, let the current take you where it will.", sub: "The record: the crossing fails — and saves you.", d: { H: 8 }, go: "A5_VIRGINIA" },
    { t: "Pull hard across the channel, past the lights, now.", sub: "Virginia or the bottom, tonight.", d: { F: 4 }, go: "E_WATER", diverge: "APR 21 — TAKEN ON THE WATER", lethal: true },
  ],
},

E_WATER: { act: 6, amb: "dirge",
  ending: {
    name: "Taken on the Water", kind: "counterfactual",
    paras: [
      `The launch finds you a hundred yards short of nowhere, a lame man and a boy in a skiff with one carbine between them and a candle still burning like a confession. There is no fight worth the name. On the deck a lieutenant turns your left hand to the lantern and reads the answer you inked into yourself as a child: three letters, J W B, blue under the skin since boyhood. You spend the night in irons on a monitor in the Anacostia — the same iron deck where, in the record, only your body would lie.`,
      `Alive, you change the trial more than the verdict. You demand the stand and get it — a military commission has small patience but vast curiosity — and you give the performance of your life, and the judge advocates answer by reading your own 1864 letter and your diary back to you, line by line, until the speech and the evidence are the same document. You hang in July, center scaffold. The one mercy your survival may purchase is not yours: with the author alive and shouting his authorship, the commission's appetite for Mary Surratt is the great uncertainty of this branch — and the play, honestly, cannot tell you if it saves her.`,
    ],
    after: [
      `SOURCED — the J W B tattoo on his left hand, self-inked in childhood, was a primary identifier of the body in the record; here it identifies the living man.`,
      `SOURCED — the river patrols were real and nearly caught them in the record; the first crossing failed precisely because they fled the gunboat lights upstream to Nanjemoy Cove.`,
      `MODELED — the trial scenes, and the carefully unresolved question of Mrs. Surratt, whose real clemency plea five of nine commissioners signed and President Johnson swore he never saw.`,
    ],
  },
},

A5_VIRGINIA: { act: 5, amb: "night", date: "April 21 – 24, 1865", place: "Nanjemoy Cove; then Virginia at last",
  title: "The Cold Welcome",
  kicker: "Act V, Scene 5 — the South he killed for does not want him.",
  body: [
    `The fleeing from the gunboat lights lands you, after a night of rowing, in Nanjemoy Cove — still Maryland, a county upstream of where you began, the river's flat joke at your expense. A day hidden, a second crossing, and on the twenty-third you stand at last in Virginia, the country of your imagination, expecting — what? Bells?`,
    `Dr. Stuart, Confederate to the bone, feeds you standing and will not let the assassin sleep under his roof. You answer the insult the only way you have left: a note in your best hand, quoting Macbeth — The sauce in meat is ceremony; Meeting were bare without it — with two dollars and fifty cents enclosed for the hospitality, having first written five and thought better of the extravagance. At Port Conway ferry three young Confederate veterans take your measure; Herold, bursting, tells them everything; and Willie Jett finds you a bed under a borrowed name — Boyd — at the farm of a man named Richard Garrett, who is kind to the wounded soldier because he does not read faces for a living.`,
  ],
  sourced: [
    `The failed first crossing to Nanjemoy, Stuart's refusal, the sarcastic Macbeth note with $2.50 enclosed (a first draft offered five), Herold's blurted confession to Jett, Ruggles, and Bainbridge, and the Boyd alias at Garrett's farm are all in testimony and the recovered note itself.`,
  ],
  modeled: [
    `The bells line; though his diary's astonishment at the South's recoil says much the same in his own voice.`,
  ],
  choices: [
    { t: "Take the bed. Be Boyd. Sleep.", sub: "Two days of porch and pretense.", d: { H: 6 }, go: "A5_GARRETT" },
  ],
},

A5_GARRETT: { act: 5, amb: "night", date: "April 25, 1865", place: "The Garrett farm, near Port Royal, Virginia",
  title: "The Locked Barn",
  kicker: "Act V, Scene 6 — the last choice the manhunt will offer you.",
  body: [
    `You play the convalescent soldier badly — too many questions about the cavalry's roads, too much hunger for the newspapers, and when Federal horsemen pour past on the Bowling Green road you bolt for the tree line with a speed no lame veteran owns. The Garrett boys watch you do it. By supper the family wants you gone; by dark they will not have you in the house. You and Herold are shown to the tobacco barn, and — fearing now that their guests are horse thieves — the boys turn the lock on the door and bed down in the corn crib to watch.`,
    `Locked in, in the dark, on a crutch, you can hear the dogs of the whole Northern Neck. Sixteen hundred dollars of your money is gone to the cause and the flight; the reward on your head is a hundred thousand; and somewhere south of here Willie Jett is meeting the 16th New York Cavalry in a hotel at Bowling Green, and deciding, with a revolver politely present, to tell them exactly where he left you. The pines are twenty steps from the barn's loose plank. One last time, the play asks.`,
  ],
  sourced: [
    `The too-eager questions, the bolt at the sight of cavalry, the family's alarm, the locked barn and the sons in the corn crib, and Jett's coerced disclosure at Bowling Green that same night are drawn from the Garretts' and troopers' accounts.`,
  ],
  choices: [
    { t: "Sleep. Boyd has done nothing. Boyd is owed his rest.", sub: "The record's last full night.", go: "A5_BARN" },
    { t: "Work the loose plank. Into the pines. Now.", sub: "Alone, on foot, on one leg.", d: { H: 10 }, go: "E_GHOST", diverge: "APR 25 — INTO THE PINES" },
  ],
},

E_GHOST: { act: 6, amb: "dirge",
  ending: {
    name: "The Long Ghost", kind: "counterfactual",
    paras: [
      `Run this night twenty times. In nineteen of them the model is merciless: a man on a crutch, alone, moneyless, with the most famous face on the continent and a hundred-thousand-dollar price on his circle, in a peninsula the 16th New York is already squeezing like a fist — Jett talks tonight either way, the dragnet walks the pines by Thursday, and you die in some farmer's smokehouse or hang in July having traded the barn's quick fire for a week of ditches. The manhunt was never really chasing a man. It was chasing a leg, a face, and a signature vanity that could not stay quiet in taverns.`,
      `And the twentieth run? The twentieth run is the reason this branch exists: the ghost. A man slips the net, goes silent forever, becomes the whispered bartender in Texas, the house painter calling himself John St. Helen, the Enid, Oklahoma suicide of 1903 whose mummified corpse toured carnival tents for forty years as John Wilkes Booth while the rubes paid a dime. The play stages the ghost in order to shoot it: the body taken from the barn was identified on the monitor Montauk by the surgeon who had cut a tumor from Booth's neck and knew his own scar, by his dentist who knew his own fillings, and by the initials J W B the man had inked into his own hand as a boy. The ghost is a story America told because the ending — useless, useless — was too small for the crime. It usually is.`,
    ],
    after: [
      `MODELED — the nineteen-in-twenty arithmetic; a probability flourish, not a statistic, resting on the documented density of the dragnet and his physical state.`,
      `SOURCED — the escape mythology (St. Helen, the Enid suicide David E. George, the touring mummy) is a real and well-documented American folklore industry; the identification chain on the Montauk — Dr. May's scar, the dental work, the tattoo — is equally real, and settles it.`,
    ],
  },
},

A5_BARN: { act: 5, amb: "pulse", date: "April 26, 1865 — 2 A.M.", place: "The tobacco barn, Garrett farm",
  title: "Give a Lame Man a Show",
  kicker: "Act V, Scene 7 — twenty-six soldiers, two detectives, one door.",
  body: [
    `Hoofbeats, many, then lanterns through every slat at once: the 16th New York Cavalry, with detectives Conger and Baker, and Willie Jett sitting his horse among them with his eyes down. They have the farmhouse, the family, the yard. They have the door. For two hours you negotiate through pine boards like a man haggling at the end of the world — give us time to consider; who are you; draw your men up at a hundred yards and I will come out and fight your whole detachment. Somewhere in the dark Baker laughs at the staging of it. Even now, you are blocking the scene.`,
    `Beside you Davy Herold breaks — he is twenty-two, he wants to live, he is whispering that he is going out. You call him a damned coward loud enough for the soldiers to hear, and then you do the one unambiguously decent thing in your last twelve days: you shout through the boards that this man is innocent of any crime whatever, and you let him go to the door. Hands first, they pull him into the lantern light. The barn is yours alone now — yours, the carbine, the crutch, and a floor of dry tobacco trash that detective Conger, circling, is already considering.`,
  ],
  sourced: [
    `The two-hour parley, the draw-up-your-men theatrics, Herold's surrender, and Booth's declaration of his innocence are from the testimony of Conger, Baker, Lieutenant Doherty, and the Garretts; phrasings vary across tellings and the scene uses the consensus versions.`,
  ],
  choices: [
    { t: "I will never be taken alive.", sub: "The record.", d: { F: 8 }, go: "A5_FIRE", lethal: true },
    { t: "Come out. Hands empty. Take the trial.", sub: "One last stage, with a roof and a verdict.", d: { F: -5 }, go: "E_DOCK", diverge: "APR 26 — SURRENDERED" },
  ],
},

E_DOCK: { act: 6, amb: "dirge",
  ending: {
    name: "The Dock at the Arsenal", kind: "counterfactual",
    paras: [
      `They give you the stage. A military commission has small patience and vast curiosity, and the country demands to see the face, so for seven weeks of a Washington June you sit in the dock at the Old Arsenal — the others hooded in canvas, you bare-faced by your own demand — and when at last you testify, it is, every paper agrees, the performance of the age: Brutus at the bar, two hours without notes. And then the judge advocates rise and read. The 1864 letter. The diary. This country was formed for the white, not for the black man, in your own hand, to your own face, until the oration and the evidence are revealed as the same document and the gallery goes quiet in the particular way a theater goes quiet when it stops believing.`,
      `You hang on July 7 at center scaffold, Powell steady on your left, Atzerodt sobbing on your right, Herold — whom your one decency could not save; he guided the flight and the rope did not care — beyond him. Whether Mary Surratt stands on that platform in this timeline is the branch's honest torment: in the record, five of her nine judges petitioned for her life and the President swore he never saw the paper. With the author alive, owning everything, center stage and starved for sole credit — the play believes her odds improve, and declines to promise it. Your last act gains a roof, a transcript, and an audience. It does not gain a different meaning.`,
    ],
    after: [
      `SOURCED — the commission's procedures, the hooded co-defendants, the July 7 scaffold order, and the Surratt clemency petition Johnson denied seeing are all record.`,
      `MODELED — every word of the testimony scenes, and Mrs. Surratt's improved-but-unpromised odds; flagged as the branch's deliberate open wound.`,
    ],
  },
},

A5_FIRE: { act: 5, amb: "fire", date: "April 26, 1865 — before dawn", place: "The burning barn; the Garrett porch",
  title: "Useless, Useless",
  kicker: "Act V, Scene 8 — the record closes. No choices remain. There never were as many as you thought.",
  body: [
    `Conger touches flame to the tobacco trash at the corner and the barn fills with a light you know better than any man alive: footlights, risen to the rafters. Through the slats the soldiers watch a silhouette on a crutch turn in the glare, carbine in hand, weighing a rush at the door — a last entrance, blocked and lit like all the others. Sergeant Boston Corbett, pressed to a gap in the boards, watches the carbine swing and fires once, against standing orders to take you alive. The ball passes through your neck, almost precisely where your bullet entered the President's skull, and severs the cord. The stage goes out from under you for the last time.`,
    `They drag you from the fire and lay you on the Garrett porch, paralyzed below the throat, and you live three hours into the dawn by force of stubbornness alone. Water on your lips. A soldier holds your hands up when you ask to see them — the hands, the J W B in boyhood ink, the instruments of all of it — and the witnesses on the porch agree on the last words to the syllable. Tell my mother I die for my country. And then, looking at the lifted hands: Useless. Useless. The sun is up. It is near the same hour of the morning at which the man you shot died, eleven days before. You are twenty-six years old, and the play is over, and the reckoning is not.`,
  ],
  sourced: [
    `Conger's fire, Corbett's unordered shot through the neck and his claim that Providence directed him, the three paralyzed hours on the porch, the lifted hands, and both final utterances are the consolidated testimony of the officers, troopers, and Garretts present.`,
  ],
  choices: [
    { t: "The reckoning.", sub: "Epilogue — what the bullet bought.", go: "EP_SIC" },
  ],
},

EP_SIC: { act: 6, amb: "dirge",
  ending: {
    name: "What the Bullet Bought", kind: "historical",
    paras: [
      `The body crosses the river it could not cross alive and is identified on the deck of the monitor Montauk past all the centuries of folklore to come: by the surgeon who had cut a tumor from that neck and knew his own scar, by the dentist who knew his own fillings, by the initials inked into the left hand in boyhood. Buried secretly under the floor of the Arsenal; released to the family in 1869; an unmarked grave in Green Mount, Baltimore, because Edwin understood that a stone would become a shrine. The republic, meanwhile, settles accounts with the supporting cast you recruited: on July 7, Powell, Herold, Atzerodt, and Mary Surratt — the first woman the federal government ever executed, her clemency petition unread on a President's desk — drop together at the Old Arsenal. Mudd, Arnold, and O'Laughlen draw life at the Dry Tortugas; O'Laughlen dies there of yellow fever in 1867 while Mudd, nursing the epidemic, earns the 1869 pardon that will never quite scrub his name. Corbett, your killer, a hatter long poisoned by his trade's mercury, waves a revolver in the Kansas legislature in 1887, is committed, escapes, and rides out of history entirely. Edwin returns to the stage in January 1866 to an ovation that stops the play, and for the remaining quarter-century of the greatest American acting career never once speaks his brother's name in public. He had, in 1864 or early '65, pulled a young man from under a moving train on a Jersey City platform: Robert Todd Lincoln, the President's son. The family ledger, like the country's, refuses to balance.`,
      `Now audit the act itself, in the assassin's own terms. He killed to save slavery: the Thirteenth Amendment was ratified within the year. He killed to avenge and rescue the white South: he murdered the one man in Washington with both the will and the power to be merciful to it — malice toward none was eleven days old when you fired — and handed Reconstruction to Andrew Johnson, under whom it curdled into a chaos that served no one he claimed to love. He killed for fame on his own terms: he received fame on history's terms instead, his surname a common noun for treachery, his profession's greatest name — his own brother's — nearly destroyed in the blast. He killed expecting the South's gratitude: the South's own papers recoiled, and he read them in a pine thicket, freezing, and wrote his bewilderment down for us. Every single objective failed. The play's argument rests on his own last word, spoken over his own hands, and it asks you to notice that he was, at the very end, for the first time in his public life, exactly accurate.`,
      `That is the study. A man is not radicalized in a theater box in one night; he is radicalized across six years of choices that each felt, in the moment, like loyalty, like clarity, like love of country — and each of which quietly sealed a door. You walked the doors. You felt which ones the play locked, and you know now who locked them. It was never the play.`,
    ],
    after: [
      `SOURCED — the identification chain, secret burial and 1869 reburial, the July 7 executions and the Surratt clemency affair, the Dry Tortugas sentences and pardons, Corbett's fate, Edwin's return and silence, and the Robert Todd Lincoln rescue are all record.`,
      `SOURCED — Stanton at the deathbed is credited with the epitaph: Now he belongs to the ages — though some present heard angels, and the dispute is its own small monument to how memory works.`,
      `MODELED — the closing audit's framing; the historical judgments within it (the amendment's ratification, Johnson's wreckage of reconciliation, the Southern press's recoil) are sourced individually.`,
    ],
  },
},

};

/* ============================================================
   ENGINE — ending card, curtain, and the play itself
   ============================================================ */

const START_M = { F: 35, C: 55, $: 40, T: 70, H: 0 };
const PRESET_IV = { F: 88, C: 60, $: 15, T: 30, H: 0 };

function EndingCard({ node, div, onRestart, onRestartIV }) {
  const e = node.ending;
  return (
    <div className="ss-end">
      <div className="k">{e.kind === "historical" ? "THE RECORD'S ENDING" : "COUNTERFACTUAL ENDING"}</div>
      <h2>{e.name}</h2>
      <div className="ep">{e.paras.map((p, i) => <p key={i}>{p}</p>)}</div>
      <div className="ss-aft">
        <div className="h">The Reckoning of Sources</div>
        {e.after.map((a, i) => <div className="i" key={i}>{a}</div>)}
      </div>
      {div && <div className="ss-dep">Departed the record · {div.label}</div>}
      <div className="ss-endbtns">
        <button className="ss-btn" onClick={onRestart}>Begin the Play Again</button>
        <button className="ss-btn r" onClick={onRestartIV}>Return to the Fourteenth</button>
      </div>
    </div>
  );
}

function Curtain({ open, onEnter }) {
  return (
    <div className={"ss-cur" + (open ? " open" : "")} aria-hidden={open}>
      <div className="lime" />
      <div className="bill">
        <div className="eyebrow">The Cumberland Series presents</div>
        <h1>SIC <span>SEMPER</span></h1>
        <div className="sub">The Tragedy of John Wilkes Booth</div>
        <div className="desc">
          An interactive study of an American radicalization, in five acts and an epilogue, 1859–1865.
          The documented record (✦), counterfactual stagecraft (◆), and the places historians still
          argue (⚑) are labeled below every scene. The play does not mourn him. It watches him.
        </div>
        <div className="orn">✦ ✦ ✦</div>
        {!open && (
          <div className="go">
            <button className="ss-btn" onClick={onEnter}>Raise the Curtain</button>
          </div>
        )}
      </div>
      <div className="ss-half l" />
      <div className="ss-half r" />
    </div>
  );
}

export default function App({ debugStart = null }) {
  const [entered, setEntered] = useState(!!debugStart);
  const [curOpen, setCurOpen] = useState(!!debugStart);
  const [nodeId, setNodeId] = useState(debugStart || "P0");
  const [m, setM] = useState(START_M);
  const [flags, setFlags] = useState({});
  const [div, setDiv] = useState(null);
  const [muted, setMutedState] = useState(false);
  const [voice, setVoice] = useState(false);
  const topRef = useRef(null);

  const node = NODES[nodeId] || NODES.P0;
  const paras = typeof node.body === "function" ? node.body(flags) : (node.body || []);
  const condition = { ...m, ...flags };
  const isLocked = c => !!(c.req && !c.req(condition));

  function choose(c) {
    if (isLocked(c)) return;
    if (c.d) setM(prev => {
      const n = { ...prev };
      Object.keys(c.d).forEach(k => { n[k] = clamp((n[k] || 0) + c.d[k]); });
      return n;
    });
    if (c.set) setFlags(prev => ({ ...prev, ...c.set }));
    if (c.diverge) setDiv({ act: node.act, label: c.diverge });
    if (c.rejoin) setDiv(null);
    setNodeId(c.go);
  }
  function restart() { setNodeId("P0"); setM(START_M); setFlags({}); setDiv(null); }
  function restartIV() { setNodeId("A4_NOON"); setM(PRESET_IV); setFlags({}); setDiv(null); }
  function enter() {
    actx(); startBed("theater");
    setCurOpen(true);
    if (typeof window !== "undefined") window.setTimeout(() => setEntered(true), 2750);
    else setEntered(true);
  }

  useEffect(() => {
    if (!entered) return;
    startBed(node.amb || "parlor");
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  }, [nodeId, entered]);

  useEffect(() => { setMuted(muted); }, [muted]);

  useEffect(() => {
    if (!entered) return;
    const endP = node.ending ? node.ending.paras : [];
    speak([node.title, ...paras, ...endP].join(" ... "), voice);
  }, [nodeId, entered, voice]);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const onKey = ev => {
      const i = parseInt(ev.key, 10);
      if (!entered || !node.choices || isNaN(i)) return;
      const c = node.choices[i - 1];
      if (c) choose(c);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  useEffect(() => () => { stopBed(); speak("", false); }, []);

  return (
    <div className="ss-root" ref={topRef}>
      <style>{CSS}</style>
      {!entered && <Curtain open={curOpen} onEnter={enter} />}
      <div className="ss-wrap">
        <div className="ss-top">
          <div className="ss-brand">SIC <b>SEMPER</b></div>
          <div className="ss-ctrl">
            <span className={"ss-chip " + (div ? "div" : "rec")}>
              {div ? "Counterfactual" : "The Record"}
            </span>
            <button className={"ss-tgl" + (muted ? "" : " on")} onClick={() => setMutedState(x => !x)}>
              {muted ? "Sound Off" : "Sound On"}
            </button>
            <button className={"ss-tgl" + (voice ? " on" : "")} onClick={() => setVoice(x => !x)}>
              {voice ? "Narration On" : "Narration Off"}
            </button>
            <button className="ss-tgl" onClick={restart}>Restart</button>
          </div>
        </div>

        <Timeline act={node.act} divergedAct={div ? div.act : null} divergedLabel={div ? div.label : null} />

        <div className="ss-main">
          <div className="ss-card">
            <div className="ss-stamp">
              <span className="d">{node.date}</span>
              <span>{node.place}</span>
            </div>
            {!node.ending && (
              <React.Fragment>
                <div className="ss-act">{node.act === 0 ? "Prologue" : node.act === 5 ? "Act V — The Manhunt" : node.act === 4 ? "Act IV — The Fourteenth" : node.act === 3 ? "Act III — The Conspiracy" : node.act === 2 ? "Act II — The Star" : "Act I — The Spectacle"}</div>
                <h1 className="ss-h1">{node.title}</h1>
                {node.kicker && <p className="ss-kick">{node.kicker}</p>}
                <div className="ss-rule" />
                <div className="ss-body">{paras.map((p, i) => <p key={i}>{p}</p>)}</div>
                <Quote q={node.quote} />
              </React.Fragment>
            )}
            {node.ending && <EndingCard node={node} div={div} onRestart={restart} onRestartIV={restartIV} />}
            {node.choices && (
              <div className="ss-choices">
                <div className="ss-chl">The Player's Choice</div>
                {node.choices.map((c, i) => {
                  const lk = isLocked(c);
                  return (
                    <button key={i} className={"ss-ch" + (c.diverge ? " div" : "") + (lk ? " lock" : "")}
                      onClick={() => choose(c)} aria-disabled={lk}>
                      <div className="t">{i + 1}. {c.t}</div>
                      {c.sub && <div className="s">{c.sub}</div>}
                      <div className="f">
                        {c.diverge && <span className="dv">⎇ departs the record</span>}
                        {c.lethal && <span className="lt">✕ a door that closes behind you</span>}
                        {!c.diverge && !c.lethal && <span>✦ the record holds</span>}
                      </div>
                      {lk && <div className="lockt">🔒 {c.lockText || "Barred to the man you have built."}</div>}
                    </button>
                  );
                })}
              </div>
            )}
            <Drawer n={node} />
          </div>
          <Meters m={m} showHeat={node.act >= 5 || m.H > 0} />
        </div>

        <div className="ss-foot">
          <div><span className="g">✦ sourced</span> · <span className="s">◆ modeled</span> · <span className="r">⚑ contested</span> — split at every scene; counterfactuals fork the timeline in red</div>
          <div>A Cumberland Series study · designed &amp; directed by the author · built with AI · sources include the 1865 conspiracy-trial record, Booth's pocket diary &amp; 1864 letter, Asia Booth Clarke, T. A. Jones, and the biographies of Kauffman, Alford &amp; Swanson</div>
        </div>
      </div>
    </div>
  );
}
