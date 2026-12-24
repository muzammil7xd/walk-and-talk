import { useRef } from "react";

const jobs = [
  {
    id: "allianz", company: "Allianz Technology SE", sign: "Allianz Technology",
    role: "Java Developer", dates: "Mar 2022 — Aug 2025",
    work: [
      ["Insurance services", "Built modular Java and Spring Boot applications using internal frameworks. I developed REST endpoints for insurance data and integrated them with the front end to reduce retrieval and response times."],
      ["Events and operations", "Configured Kafka topics and consumer groups for stable, faster processing. I deployed applications to AWS and monitored performance in Dynatrace."],
      ["Code quality", "Resolved critical SonarQube findings, refactored code, and reviewed changes with other teams to keep modules working together."],
      ["Team delivery", "Worked in Agile teams and helped increase sprint completion rates by 15%."],
    ],
  },
  {
    id: "fiix", company: "Fiix by Rockwell Automation", sign: "Fiix",
    role: "Software Engineer II", dates: "Sep 2025 — Present",
    work: [
      ["Audit Trail at scale", "Partitioned large audit log tables in Fiix CMMS to resolve query timeouts. I restructured storage and tuned indexes and partitions to retrieve millions of records with less database load."],
      ["Reliability", "Fixed critical bugs and stability issues in the legacy core codebase, helping maintain 99.9% uptime."],
      ["AI document search", "Built a retrieval-augmented generation prototype that embeds internal developer documentation in a vector database so engineers can find answers without manually searching documents."],
      ["Test data", "Built a synthetic data generator that uses source database schemas to populate target databases with realistic, schema-compliant data for testing and validation."],
    ],
  },
];

function Building({ factory, sign }: { factory: boolean; sign: string }) {
  return (
    <svg aria-hidden="true" className="building" viewBox="0 0 420 370" strokeWidth="2.6">
      {factory ? <>
        <path fill="url(#hatch)" d="M320 190 327 25h36l7 183z"/>
        <path fill="var(--paper)" d="M323 28V16h45v12zm-4 31h49v15h-49zM18 367V142l104-64v62l109-64v62l97-57v54l72 26v205Z"/>
        <path d="m25 142 89-53m17 50 91-51m20 49 77-45M44 329h39m-23 8h39m211-36h55m-42 8h53"/>
        <path fill="url(#hatch)" d="M370 152l30 10v204h-30z"/>
      </> : <>
        <path fill="var(--paper)" d="M19 367 17 105l51-16V45l270-5 1 51 58 13 3 262Z"/>
        <path fill="url(#hatch)" d="M342 92l55 12 3 262h-58ZM66 88l-48 16v262h48Z"/>
        <path fill="var(--paper)" d="M61 54V37l286-5v16zM167 35V15h66v19"/>
        <path d="M67 75h270M67 89h270M68 103h270M68 117h270M68 130h270M106 57v72m52-72v73m48-73v73m51-73v73m46-73v73"/>
      </>}
      <path fill="var(--paper)" d="M38 142l319-4 1 60-318 3z"/>
      <text x="198" y="181" fill="currentColor" stroke="none" textAnchor="middle" fontFamily="Caveat" fontWeight="600" fontSize={factory ? 48 : 35}>{sign}</text>
      {[0,1,2,3,4].map(i =>
        <g key={i} transform={`translate(${69+i*54} 219)`}>
          <path d="M0 0h40v41H0Zm20 0v41M0 21h40M-3 45h46"/>
          <path strokeWidth="1.4" d="m4 12 8-8m-5 13L16 8m10 28 8-8"/>
        </g>)}
      <path fill="var(--paper)" d="M120 365v-74h137v74m-151-72 13-14h140l13 14z"/>
      <path className="door" fill="var(--blue)" d="M140 365v-68h96v68Z"/>
      <path stroke="var(--paper)" d="M188 299v65m-9-37v11m18-11v11m-48-24 8-9m-6 16 13-15"/>
      <path d="M4 367q214-5 409 0M55 361l-5-12 11 7 4-19 5 22 10-12m256 15-10-12 13 6 4-21 6 21 11-11"/>
    </svg>
  );
}

function Office({ job, index }: { job: typeof jobs[number]; index: number }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <article className="office">
      <div className="office-copy">
        <p className="note">04 / Experience &nbsp; {index + 1} of 2</p>
        <h2>{job.company}<span>.</span></h2>
        <p className="role">{job.role}</p>
        <p>{job.dates} · Pune</p>
      </div>
      <button className="enter" type="button" aria-haspopup="dialog" aria-label={`Enter ${job.company}`}
        onClick={() => dialog.current!.showModal()}>
        <span className="note">Enter building
          <svg viewBox="0 0 50 40" strokeWidth="2"><path d="M3 3q38 0 32 31m-9-9 9 10 10-9"/></svg>
        </span>
        <Building factory={job.id === "fiix"} sign={job.sign}/>
      </button>
      <dialog ref={dialog} aria-labelledby={job.id} data-lenis-prevent=""
        onKeyDown={event => {
          if (event.key === "Escape") {
            event.preventDefault();
            event.currentTarget.close();
          }
        }}
        onClose={event => { event.currentTarget.scrollTop = 0; }}>
        <div className="inside">
          <form method="dialog">
            <button type="submit" className="exit">
              <svg aria-hidden="true" width="28" viewBox="0 0 32 20" strokeWidth="2"><path d="M30 9 3 10m10-8L2 10l11 8"/></svg>
              Exit building
            </button>
          </form>
          <p className="note">Pune / {job.dates}</p>
          <h2 id={job.id}>{job.company}</h2>
          <p className="role">{job.role}</p>
          <div className="work">
            {job.work.map(([heading, detail], i) =>
              <div key={heading}>
                <h3><strong>0{i+1} /</strong> {heading}</h3>
                <p>{detail}</p>
              </div>)}
          </div>
        </div>
      </dialog>
    </article>
  );
}

export default function Experience() {
  return (
    <section className="experience" aria-label="Experience">
      {jobs.map((job, i) => <Office job={job} key={job.id} index={i}/>)}
    </section>
  );
}
