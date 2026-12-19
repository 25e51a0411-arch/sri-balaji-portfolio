import { useState } from "react";
import { motion } from "framer-motion";

const spots = [
  { x: 48.9, y: 48, t: "IoT dashboard", d: "Where sensor readings become charts and plain-language status, like the health band's guardian dashboard." },
  { x: 77.2, y: 57.7, t: "Laptop", d: "Writing and testing microcontroller code." },
  { x: 18.9, y: 66.9, t: "ESP32 development board", d: "The microcontroller behind both of my projects." },
  { x: 29.1, y: 66.5, t: "PCB layout", d: "Learning schematic capture and board layout in KiCad." },
  { x: 17.2, y: 32.7, t: "Breadboard prototype", d: "Trying circuits out on a breadboard, or in Wokwi and Tinkercad, before committing to hardware." },
  { x: 89.8, y: 66.3, t: "Sensors", d: "Temperature, motion and optical sensing parts, such as those used in the health band." },
  { x: 78.3, y: 20.2, t: "Circuit diagram", d: "Wiring diagrams that document how each prototype is connected." },
];

export default function Workspace() {
  const [a, setA] = useState(0);
  const pins = Array.from({ length: 9 }, (_, i) => 116 + i * 12.5);
  return (
    <div>
      <div className="relative mx-auto max-w-4xl">
        <svg viewBox="0 0 900 520" className="w-full" role="img" aria-label="Illustrated electronics workspace with a monitor showing a dashboard, a laptop, an ESP32 board, a PCB, a breadboard and sensors">
          {/* light */}
          <line x1="470" y1="0" x2="470" y2="70" stroke="#17233d" />
          <polygon points="440,70 500,70 515,95 425,95" fill="#17233d" />
          <motion.polygon points="425,95 515,95 650,370 290,370" fill="#cfe2f3" opacity=".4" animate={{ opacity: [0.3, 0.45, 0.3] }} transition={{ duration: 5, repeat: Infinity }} />
          {/* wall frame: circuit diagram */}
          <rect x="640" y="60" width="130" height="90" fill="#fff" stroke="#17233d" strokeWidth="3" />
          <path d="M655 108h30v-22h26v44h26v-22h20" fill="none" stroke="#5a1b2e" strokeWidth="2.5" />
          <circle cx="685" cy="108" r="4" fill="#17233d" /><circle cx="737" cy="108" r="4" fill="#17233d" />
          {/* shelf + breadboard */}
          <rect x="70" y="192" width="190" height="7" fill="#17233d" />
          <rect x="80" y="148" width="150" height="44" rx="4" fill="#f1ece0" stroke="#17233d" strokeWidth="2" />
          {[0, 1].map((r) => Array.from({ length: 16 }, (_, i) => <circle key={`${r}-${i}`} cx={92 + i * 8.6} cy={162 + r * 20} r="1.8" fill="#17233d" opacity=".55" />))}
          <path d="M101 162q10-26 40-10M170 162q14-24 38-8M127 182q16 16 48 4" fill="none" stroke="#5a1b2e" strokeWidth="3" strokeLinecap="round" />
          <circle cx="210" cy="182" r="5" fill="#e0b94a" />
          <rect x="240" y="168" width="14" height="24" fill="#9bb7a0" /><circle cx="247" cy="160" r="9" fill="#7ea486" /><circle cx="241" cy="156" r="6" fill="#8fb698" />
          {/* desk */}
          <rect x="70" y="370" width="770" height="14" fill="#d9b27c" />
          <path d="M115 384L82 505M795 384L828 505M100 450h710" stroke="#17233d" strokeWidth="6" fill="none" />
          {/* monitor */}
          <rect x="300" y="170" width="280" height="170" rx="7" fill="#17233d" />
          <rect x="312" y="182" width="256" height="140" fill="#0f1a30" />
          {[[326, 70, "#5a1b2e"], [346, 50, "#cfe2f3"], [366, 85, "#e0b94a"], [386, 60, "#cfe2f3"]].map(([x, h, c]) => <motion.rect key={x} x={x} y={312 - h} width="12" height={h} fill={c} initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} style={{ transformOrigin: `${x}px 312px` }} transition={{ duration: 1 }} />)}
          <motion.polyline points="420,290 450,262 480,276 510,230 540,246 560,214" fill="none" stroke="#cfe2f3" strokeWidth="2.5" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ duration: 1.6 }} />
          <rect x="420" y="196" width="60" height="6" fill="#cfe2f3" opacity=".6" /><rect x="500" y="196" width="50" height="6" fill="#cfe2f3" opacity=".3" />
          <rect x="428" y="340" width="24" height="22" fill="#17233d" /><rect x="398" y="362" width="84" height="8" rx="2" fill="#17233d" />
          {/* laptop */}
          <rect x="622" y="262" width="146" height="88" rx="5" fill="#17233d" />
          {[[634, 276, 50, "#e0b94a"], [644, 288, 70, "#cfe2f3"], [644, 300, 40, "#d78aa0"], [654, 312, 66, "#cfe2f3"], [634, 324, 34, "#e0b94a"]].map(([x, y, w, c], i) => <rect key={i} x={x} y={y} width={w} height="5" rx="2" fill={c} />)}
          <rect x="608" y="350" width="174" height="12" rx="4" fill="#c7d0de" />
          {/* ESP32 */}
          <rect x="110" y="328" width="120" height="40" rx="4" fill="#0f1a30" />
          <rect x="168" y="334" width="46" height="28" fill="#c7d0de" />
          <path d="M118 334h14v-9h10v9h14" fill="none" stroke="#e0b94a" strokeWidth="2" />
          {pins.map((x) => <g key={x}><rect x={x} y="324" width="5" height="5" fill="#e0b94a" /><rect x={x} y="367" width="5" height="5" fill="#e0b94a" /></g>)}
          <text x="124" y="356" fill="#fff" fontSize="9" fontFamily="DM Mono, monospace">ESP32</text>
          {/* PCB */}
          <rect x="242" y="320" width="46" height="50" fill="#cfe2f3" stroke="#17233d" strokeWidth="2" />
          <path d="M250 332h14v12h16M250 354h10M264 360v-8h16" fill="none" stroke="#17233d" strokeWidth="1.6" />
          <circle cx="250" cy="332" r="2.4" fill="#5a1b2e" /><circle cx="280" cy="344" r="2.4" fill="#5a1b2e" /><rect x="268" y="326" width="12" height="8" fill="#17233d" />
          {/* sensors */}
          <rect x="797" y="322" width="12" height="46" rx="6" fill="#1f2a44" /><path d="M800 368v8M803 368v10M806 368v8" stroke="#17233d" strokeWidth="1.5" />
          <circle cx="824" cy="352" r="11" fill="#5a1b2e" /><circle cx="824" cy="352" r="4" fill="#cfe2f3" />
          {/* mug */}
          <rect x="560" y="344" width="22" height="26" rx="3" fill="#fff" stroke="#17233d" strokeWidth="2" />
        </svg>

        {spots.map((s, i) => (
          <button key={s.t} type="button" onClick={() => setA(i)} onMouseEnter={() => setA(i)} onFocus={() => setA(i)}
            aria-label={`${i + 1}. ${s.t}`} aria-pressed={a === i}
            className="group absolute grid h-7 w-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-burgundy font-mono text-[11px] text-white ring-2 ring-white transition hover:scale-110 aria-pressed:bg-navy"
            style={{ left: `${s.x}%`, top: `${s.y}%` }}>
            <span className="absolute inset-0 animate-ping rounded-full bg-burgundy/40 group-aria-pressed:hidden motion-reduce:hidden" aria-hidden="true" />
            <span className="relative">{i + 1}</span>
          </button>
        ))}
      </div>
      <div className="mx-auto mt-6 max-w-xl border border-navy/20 bg-white p-5 text-center" aria-live="polite">
        <p className="label">{String(a + 1).padStart(2, "0")} · on my desk</p>
        <p className="mt-1 font-display text-lg">{spots[a].t}</p>
        <p className="mt-1 text-sm text-navy/70">{spots[a].d}</p>
      </div>
    </div>
  );
}
