const badges = [
  [
    ["Backend", "Java · Spring Boot", "Microservices · REST APIs"],
    ["Persistence", "SQL · Hibernate · JPA"],
  ],
  [
    ["Cloud & messaging", "AWS (EC2, S3) · Docker", "Kubernetes · Kafka · Axon"],
    ["Build & delivery", "Jenkins · Maven", "CI/CD pipelines"],
  ],
  [
    ["Testing", "Unit Testing · Postman", "Integration Testing"],
    ["Monitoring", "SonarQube · Dynatrace", "Datadog"],
  ],
  [
    ["AI technologies", "Gen AI · LLMs", "RAG · Vector DB"],
    ["Team workflow", "JIRA · Agile · Scrum"],
  ],
];

export default function Skills() {
  return (
    <section className="skills" aria-labelledby="skills-title">
      <div className="skills-heading">
        <p className="note">03 / My toolkit</p>
        <h2 id="skills-title">Skills<span>.</span></h2>
        <svg aria-hidden="true" viewBox="0 0 260 18" stroke="var(--blue)" strokeWidth="3">
          <path pathLength="1" d="M3 14Q82 0 256 6Q190 4 83 15"/>
        </svg>
      </div>
      <ul>
        {badges.map(groups => (
          <li className="badge" key={groups[0][0]}>
            <svg aria-hidden="true" className="badge-outline" viewBox="0 0 300 190" preserveAspectRatio="none" strokeWidth="2">
              <path fill="var(--paper)" d="M7 10Q104 4 275 6l18 18-2 156Q154 186 6 181L7 8m268-2-2 21 20-3M2 36l1 110m32 40 117-1"/>
              <path stroke="var(--blue)" strokeWidth="3" d="m12 5-5-12m14 12 4-10m-18 19-13-4"/>
            </svg>
            {groups.map(([heading, ...lines]) => (
              <div key={heading}>
                <h3>{heading}</h3>
                {lines.map(line => <p key={line}>{line}</p>)}
              </div>
            ))}
          </li>
        ))}
      </ul>
    </section>
  );
}
