"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { PersonaId } from "@/lib/personas";
import "./slot-machine.css";

type Props = { onEnter: (persona: PersonaId) => void; onComplete: () => void; onSpinStart: () => void };
const PERSONAS: PersonaId[] = ["secure", "anxious", "avoidant"];
const SYMBOLS = ["♠︎", "♦︎", "♣︎"];

export default function SlotMachineEntry({ onEnter, onComplete, onSpinStart }: Props) {
  const [reels, setReels] = useState([0, 1, 2]);
  const strips = useRef<Array<HTMLDivElement | null>>([]);
  const [pulling, setPulling] = useState(false);
  const [turning, setTurning] = useState(false);
  const [missed, setMissed] = useState(false);
  const locked = useRef(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const sound = useRef<HTMLAudioElement | null>(null);
  const later = useCallback((fn: () => void, ms: number) => { timers.current.push(setTimeout(fn, ms)); }, []);

  const spin = useCallback(() => {
    if (locked.current) return;
    locked.current = true;
    setMissed(false);
    setPulling(true);

    later(() => setPulling(false), 350);
    const first = Math.floor(Math.random() * 3);
    const target = Math.random() < 0.8
      ? [first, first, first]
      : [first, (first + 1 + Math.floor(Math.random() * 2)) % 3, Math.floor(Math.random() * 3)];
    sound.current = new Audio("/sounds/reels-spin.mp3");
    sound.current.volume = 0.72;
    void sound.current.play().catch(() => undefined);
    onSpinStart();
    [1850, 2150, 2440].forEach((time, index) => {
      const start = reels[index];
      const end = 12 + target[index];
      strips.current[index]?.animate([
        { transform: `translateY(-${start * 100}%)` },
        { transform: `translateY(-${end * 100}%)` }
      ], { duration: time, easing: "cubic-bezier(.32,.04,.23,1)", fill: "none" });

    });
    setReels(target);
    later(() => {
      sound.current?.pause();
      if (target.every(value => value === target[0])) {
        setTurning(true);
        onEnter(PERSONAS[target[0]]);
        later(onComplete, 1500);
      } else {
        locked.current = false;
        setMissed(true);
      }
    }, 2500);
  }, [later, onComplete, onEnter, onSpinStart, reels]);

  useEffect(() => {
    const keydown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (event.code !== "Space" || event.repeat || event.altKey || event.ctrlKey || event.metaKey || target?.isContentEditable || /^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(target?.tagName ?? "")) return;
      event.preventDefault(); spin();
    };
    window.addEventListener("keydown", keydown);

    return () => { window.removeEventListener("keydown", keydown); };
  }, [spin]);

  useEffect(() => { const pending = timers.current; return () => { pending.forEach(clearTimeout); sound.current?.pause(); }; }, []);

  return <main className={`slot-entry${turning ? " page-turning" : ""}`}>
    <div className="entry-paper-grain" aria-hidden="true" />
    <div className="floating-cards" aria-hidden="true">{["♠","♣","♦","♥","♠","♦"].map((suit,index)=><span key={index} className={`floating-card card-${index}`}>{suit}</span>)}</div>
    <div className="slot-art" role="group" aria-label="Black and white screen printed slot machine with three reels">
      <svg className="slot-illustration" viewBox="0 0 720 610" aria-hidden="true">
        <defs>
          <filter id="ink-noise" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="3" seed="8" result="noise"/><feColorMatrix in="noise" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 5 -3.4"/></filter>
          <mask id="ink-wear"><rect width="720" height="610" fill="white"/><rect width="720" height="610" filter="url(#ink-noise)" opacity=".8"/></mask>
        </defs>
        <g fill="#171717" mask="url(#ink-wear)">
          <path d="M157 185v-42q0-23 24-23h19V92q0-22 23-22h247q23 0 23 22v28h20q23 0 23 23v42h-24v-40h-42V95H224v50h-42v40z"/>
          <path d="M84 207Q84 165 130 165h419q46 0 46 42v306q0 46-46 46H130q-46 0-46-46zm21 0v306q0 24 25 24h419q25 0 25-24V207q0-21-25-21H130q-25 0-25 21z" fillRule="evenodd"/>
          <rect x="120" y="215" width="439" height="276" rx="28"/>
          <rect x="625" y="440" width="38" height="74" rx="8"/>
        </g>
        <g fill="#eee7dc">{Array.from({length:10},(_,i)=><circle key={i} cx={222+i*28} cy="81" r="4.2"/>)}{[0,1,2].map(i=><g key={i}><circle cx="169" cy={135+i*15} r="4"/><circle cx="524" cy={135+i*15} r="4"/></g>)}</g>
        <text x="348" y="126" textAnchor="middle" className="slot-heading-small">YOU’RE THE</text>
        <text x="348" y="163" textAnchor="middle" className="slot-heading">JACKPOT</text>
        <g className={pulling ? "slot-lever pulled" : "slot-lever"}><path d="M633 235h22v208h-22z" fill="#171717"/><circle cx="644" cy="220" r="28" fill="#171717" mask="url(#ink-wear)"/></g>
      </svg>
      <div className="slot-reels" aria-hidden="true">{reels.map((symbol,index)=><div className="slot-reel" key={index}><div className="slot-reel-strip" ref={node => { strips.current[index] = node; }} style={{transform: `translateY(-${symbol * 100}%)`}}>{Array.from({length:15}, (_, i) => <span key={i}>{SYMBOLS[i % 3]}</span>)}</div></div>)}</div>
      <button className="slot-pull" type="button" aria-label="Pull the lever and spin" onClick={spin} />
    </div>
    <p className="entry-instruction">{missed ? "MIXED / PRESS SPACE TO TRY AGAIN" : "PRESS SPACE TO PLAY"}</p>
  </main>;
}
