export default function About() {
  return (
    <section className="about" aria-labelledby="about-title">
      <div className="wall">
        <div className="about-title">
          <span className="note">02 / Behind the code</span>
          <h2 id="about-title" aria-label="About me.">
            {"About me.".split("").map((letter, i) =>
              <span key={i} aria-hidden>{letter === " " ? "\u00a0" : letter}</span>)}
          </h2>
          <svg aria-hidden="true" viewBox="0 0 405 28" strokeWidth="3" stroke="var(--blue)">
            <path className="underline-ink" pathLength="1" d="M2 22Q125 1 395 5Q232 6 83 24"/>
          </svg>
        </div>
        <div className="bio">
          <svg aria-hidden="true" className="absolute inset-0 w-full h-full" viewBox="0 0 480 176" preserveAspectRatio="none">
            <path fill="var(--paper)" strokeWidth="2" d="M3 6 477 1 475 173 6 175 2 4m11 167 312-2"/>
            <path d="M14 15l6 6m0-6-6 6m443-7 6 6m-6 0 6-6M16 154l6 6m0-6-6 6m441-9 6 6m-6 0 6-6"/>
          </svg>
          <p className="relative">I’m a Java developer in Pune with 4+ years of experience. At Fiix by Rockwell Automation, I make slow, heavy systems quick.</p>
        </div>
      </div>
      <div className="workspace" aria-hidden="true">
        <svg className="chair" viewBox="0 0 500 300" strokeWidth="3" fill="var(--paper)">
          <path fill="var(--paper)" d="M166 245l-12-96 7-1 13 92m-14-46q-10 3-11-6l-6-41q0-7 8-8l10-1q7 0 8 8l5 37q2 9-6 10z"/>
          <path fill="var(--paper)" d="M168 245h8l-9 53h-6zm62 0h8l10 53h-6z"/>
          <path fill="var(--paper)" d="M163 237q38-3 76-1 8 0 6 10l-85 1q-4-7 3-10z"/>
          <path stroke="var(--blue)" d="m150 151 9-6m-8 13 12-8m-10 15 10-7m2 84 25-1"/>
        </svg>
        <svg className="desk" viewBox="0 0 500 300" strokeWidth="3">
          <path fill="var(--paper)" d="M256 190h182v10H256zm69 10h7l-4 99h-6zm96 0h8l5 99h-6z"/>
          <path fill="#252523" d="m259 187 65 1 12-48 14 1-15 49h-76z"/>
          <path stroke="var(--blue)" d="m294 150-12 8 10 7m20-16 10 7-11 9m-6-20-7 24"/>
          <path fill="var(--paper)" d="M376 162h27l-3 27h-20zm28 4q20 0-2 15"/>
          <path d="M384 155c-12-11 10-12 0-24m12 24c-8-7 9-14 1-22"/>
          <g transform="translate(-34 0)">
            <path fill="var(--paper)" d="M99 298h53l6-49H90zm25-50q-45-20-43-55 41 14 43 55zm1-2q40-24 36-54-34 7-36 54zm-1-12q-26-38 4-74 20 32-4 74z"/>
            <path d="m99 260 54-1m-49 30 12-11m-11 18 14-13m7-34-1-64"/>
          </g>
        </svg>
      </div>
    </section>
  );
}
