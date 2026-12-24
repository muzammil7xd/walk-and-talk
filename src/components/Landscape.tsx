const buildings = [52,88,71,119,65,95,35,54,30,21,40,18,26,31,12,14,22,19,34,21,54,41,69,91,59,108,65,42];

export default function Landscape() {
  return (
    <div aria-hidden="true">
      <svg className="plane absolute" viewBox="0 0 212 111">
        <path strokeDasharray="5 6" d="M2 104c46-5 111-47 79-58S40 126 158 34"/>
        <path stroke="var(--blue)" strokeWidth="2.5" d="M141 22 208 3l-30 52-9-22-13 10 3-17-18-4 67-19-39 30m-10-7 49-23"/>
      </svg>
      <svg className="definitions absolute" width="0" height="0">
        <defs>
          <pattern id="hatch" width="5" height="5" patternUnits="userSpaceOnUse">
            <path strokeWidth=".7" d="M0 5 5 0"/>
          </pattern>
          <g id="pine" strokeWidth="2">
            <path fill="var(--paper)" d="M0 0v-94l-13 27 6-2-15 25 9-3-16 29 28-7 28 6-14-24 8 2L8-68l5 3-13-29"/>
            <path d="M0-84V1m-1-55-6-5m7 20 12-11M0-30l-12-8m12 6 10-6"/>
            <path fill="url(#hatch)" d="M-1-85-22-22l21-5z"/>
          </g>
          <g id="far">
            <path d="M0 208l78-63 32 20 55-28 34 9 85-48 18 11 19-4 64 55 62-47 35 19 52 35 48-23 136 63 105-43 67 16 128-94 19 12 24-3 63 53 56-17 84 55 65-26 71 48"/>
            <path d="m204 149 79-48-12 26 17-8 12 16 5-21 18 14-3-20m607 49 91-69-24 41 24-19 12 11 7-18 37 25-13-29"/>
            <path d="M182 57q-27-5-4-11 4-14 21-8 13-33 42-4 14-4 21 11 38 8-5 8zm35 4h33m552 33q-19-8 15-12 5-17 21-11 17-29 38 2 17 0 19 12 38 5-6 5z"/>
            {buildings.map((height, i) => (
              <g key={i} transform={`translate(${i*50} ${232-height})`}>
                <path fill="var(--paper)" d={`M0 ${height}V0l36-3 14 7v${height-4}`}/>
                <path fill="url(#hatch)" d={`M36-3v${height}h14V4z`}/>
                {height>75 && <path d="M9-2v-8h16v8m-8-8v-15"/>}
                {Array.from({length:Math.floor(height/16)},(_,j)=>
                  <path key={j} strokeWidth="3" transform={`translate(7 ${j*16+6})`} d="M0 0v6m9-6v6m9-6v6"/>)}
              </g>
            ))}
          </g>
          <g id="street" strokeWidth="2">
            <path d="M0 240q280-3 543-1t857 1M13 244l209-1m207 2 329-2m212 2 384-2"/>
            <path d="M0 61q67 38 142-13M0 74q78 24 142-20"/>
            <path fill="var(--paper)" d="m136 239 4-202q3-31 30-31 25 1 28 29h-4q-6-25-24-24-27 3-25 31l2 197zM184 46q11-26 26 0z"/>
            <path d="M190 48q5 11 13-1m-73 192 2-40h18l3 40m-18-39 12 4-12 6 12 5-12 6 12 5-12 6M131 52h21"/>
            <use href="#pine" transform="translate(43 239) scale(1.39)"/>
            <use href="#pine" transform="translate(85 239) scale(.76)"/>
            <use href="#pine" transform="translate(1275 239) scale(1.2)"/>
            <use href="#pine" transform="translate(1354 239) scale(1.82)"/>
            <path fill="var(--paper)" d="M245 190l115-2-2 24-112 1zm-7 26h127v6H238z"/>
            <path d="M249 198h107m-106 7 106-1m-101-17 2 29m86-30-1 30m-89 6-5 17m13-17-4 16m85-16 3 16m5-16 4 16"/>
            <path d="M384 239l-8-10 9 6 5-17 2 17 9-7m482 11-9-8 10 3 3-12 4 13 10-9m315 13-6-8 10 3 2-13 6 14 8-7"/>
            <path strokeWidth="2.5" d="M373 66q12-2 18 9 3-13 16-15m18-22q9 0 13 7 4-9 13-11m-20 53q7 0 10 6 3-7 11-8"/>
          </g>
          <g id="start-sign" transform="translate(1094 117) rotate(-4)" strokeWidth="2">
              <path fill="var(--paper)" d="M-6 122V-8H4v130z"/>
              <path stroke="var(--blue)" strokeWidth="3" fill="var(--paper)" d="M-54 0 49-2 72 19 50 39-53 40z"/>
              <text x="-40" y="29" fill="var(--blue)" stroke="none" fontFamily="Caveat" fontSize="31" fontWeight="600">START</text>
              <path d="M-5 68 4 61m-9 13 9-7m-9 47 8-7"/>
          </g>
          <path id="marks" strokeWidth="2" d="M3 7h32m40 13 184-2m-90-12 45 1m131 12h23m30-13 80 2m-49 6h20m162 7 91 1m104-16 98-1m-67 8 20 1m132 9 128-2m47-14 97 1m40 12 86-2"/>
        </defs>
      </svg>
      {["far","street","marks"].map(layer =>
        <div className={`strip ${layer}`} key={layer}>
          {Array.from({length:layer === "marks" ? 12 : layer === "street" ? 7 : 3}, (_,i) =>
            <svg key={i} viewBox={`0 0 1400 ${layer==="marks"?30:240}`}>
              <use href={`#${layer}`}/>
              {layer === "street" && i === 0 && <use href="#start-sign"/>}
            </svg>)}
        </div>)}
    </div>
  );
}
