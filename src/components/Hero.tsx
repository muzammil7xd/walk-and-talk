"use client";

import { useRef } from "react";
import Character from "./Character";
import About from "./About";
import Landscape from "./Landscape";
import Skills from "./Skills";
import Experience from "./Experience";
import AfterHours from "./AfterHours";
import Connect from "./Connect";
import useScrollWalk from "../hooks/useScrollWalk";

export default function Hero() {
  const root = useRef<HTMLDivElement>(null);
  useScrollWalk(root);
  return (
    <div ref={root} className="hero relative isolate overflow-hidden">
      <header className="flex items-center justify-between">
        <svg width="71" height="42" viewBox="0 0 80 46" aria-label="MM" role="img">
          <path strokeWidth="4" d="M4 37 17 7l-2 23L38 4 27 37 47 8l-3 23L67 5 55 38"/>
          <path strokeWidth="2.5" stroke="var(--blue)" d="M3 43q29-9 69-5L39 42"/>
          <circle cx="69" cy="28" r="3" fill="var(--blue)" stroke="none"/>
        </svg>
        <button type="button" className="replay flex items-center gap-2 uppercase hover:text-[var(--blue)]">
          <svg width="18" height="18" viewBox="0 0 24 24" strokeWidth="1.8"><path d="M4 10a8.5 8.5 0 1 1 1 7M3 4l.5 7L10 9"/></svg>
          Replay intro
        </button>
      </header>
      <div className="camera absolute inset-0 pointer-events-none">
        <div className="title absolute w-full text-center">
          <div className="greeting note">Hey, I’m
            <svg viewBox="0 0 76 40"><path d="M2 5Q49-5 65 34M52 26l14 9 1-16"/></svg>
          </div>
          <h1 aria-label="MUZAMMIL">
            {"MUZAMMIL".split("").map((letter, i) =>
              <span aria-hidden key={i}><b>{letter}</b><i className="bleed">{letter}</i></span>)}
          </h1>
          <p>Software Engineer <em>&amp;</em> <span className="relative inline-block">AI Enthusiast
            <svg className="absolute w-full" viewBox="0 0 170 11" stroke="var(--blue)" strokeWidth="2">
              <path d="M2 8Q70-1 167 4Q82 3 43 9"/>
            </svg>
          </span></p>
        </div>
        <Landscape />
        <svg className="rush" aria-hidden="true" viewBox="0 0 1000 600" preserveAspectRatio="none">
          <path d="M-10 264h185m-155 8h64m44 61h145M0 451h220m-161 7h98m-180 19h111M755 302h163m-124 6h60m-30 103h210m-160 7h88M711 468h155m30 12h118"/>
        </svg>
        <div className="label note">That’s me!
          <svg viewBox="0 0 110 60"><path d="M3 4q-2 29 40 26c31-3 13-24 4-10S52 54 102 49M89 39l14 10-12 9"/></svg>
        </div>
        <About />
        <Skills />
        <Experience />
        <AfterHours />
        <Connect />
        <Character />
      </div>
      <footer className="absolute flex justify-between items-center uppercase">
        <span className="chapter"><strong>01</strong> / <span>Intro</span></span>
        <div className="flex items-center gap-3">
          <svg width="17" height="25" viewBox="0 0 17 25" strokeWidth="1.6">
            <rect x="1" y="1" width="15" height="23" rx="7.5"/><path stroke="var(--blue)" strokeWidth="2.5" d="M8.5 6v5"/>
          </svg>
          <span className="hint">Scroll to walk</span>
        </div>
        <div className="meter"><i /></div>
      </footer>
    </div>
  );
}
