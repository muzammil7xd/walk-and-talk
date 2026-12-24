export default function AfterHours() {
  return (
    <section className="after-hours" aria-labelledby="after-hours-title">
      <div className="office-copy">
        <p className="note">05 / Weekends</p>
        <h2 id="after-hours-title">After work hours<span>.</span></h2>
        <p>On weekends, I go to tech meetups to meet other developers, swap ideas, and learn something new.</p>
      </div>
      <svg className="meetup" viewBox="0 0 440 360" aria-hidden="true" strokeWidth="3">
        <path d="M16 50Q220 6 423 43M24 57Q214 12 413 47"/>
        <g fill="var(--paper)">
          <path d="M33 48l21 27 12-33M103 35l20 24 15-28m173 0 12 26 20-24m32 4 9 28 22-24"/>
          <path d="M114 95l297-4 2 157-303 3zM105 84l315-3v12l-314 3zM211 251l-51 105m145-106 44 106m-165-45h146"/>
        </g>
        <text x="262" y="139" fontFamily="Caveat" fontWeight="600" fontSize="41" textAnchor="middle" fill="currentColor" stroke="none">Tech Meetup</text>
        <g stroke="var(--blue)" strokeWidth="4">
          <path pathLength="1" className="meetup-line" d="M161 151Q238 143 363 149L251 155"/>
          <path d="m241 178-25 18 25 17m35-38-17 44m36-40 22 17-22 18"/>
        </g>
        <g fill="var(--paper)">
          <path d="M48 210Q31 217 42 246l9 36 2 65h16l8-62 10 62h16l-1-75 6-43 42-33-10-12-45 26Z"/>
          <path fill="#222" d="M49 272l54-1-1 76H87l-10-62-8 62H53z"/>
          <path d="M51 346q-21 6-14 11h32v-11zm35 0v11h34q-1-9-17-11zM53 185q-3 27 20 28 25 0 22-34-6-25-28-15-17 4-14 21Z"/>
          <path fill="#222" d="M52 193q-16-11-4-24-3-12 11-11 8-13 20-4 18-5 20 14l-29 10-12 17z"/>
          <path d="M62 186h35m-31-1q6 18 14 0m3 0q8 18 13 0m-21 15q7 5 13-2m-42 25-19-15-4-32-12 2 1 38 30 34m17-36 15 25 17-26m-24 26h16v16H67z"/>
          <path stroke="var(--blue)" d="M6 162l-4-10m17 8 6-14m5 20 9-7"/>
          {[197,291,384].map((x, i) =>
            <g key={x} transform={`translate(${x} 356)`}>
              <path d="M-25-78q-4-30 22-32t27 28q1 29-24 29t-25-25Z"/>
              <path fill={i===1 ? "url(#hatch)" : "#222"} d={i===1
                ? "M-28-66q-16-47 21-49 40-6 36 50l-17-7-1-15-11 18Z"
                : "M-25-69q-17-28 1-35 2-16 16-9 19-16 28 4 18 4 4 39l-14-9-20 5Z"}/>
              <path d="M-39-5v-26q3-23 29-26h21q25 4 27 24V-5"/>
              <path d="M-27 1v-38h55V1M-26-24h54"/>
            </g>)}
        </g>
        <path d="M14 357q186 2 415-1"/>
      </svg>
    </section>
  );
}
