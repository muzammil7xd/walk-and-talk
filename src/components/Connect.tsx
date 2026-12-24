const email = "mujammilmulla6@gmail.com";
const links = [
  { label: email, href: `mailto:${email}` },
  { label: "GitHub", href: "https://github.com/muzammil7xd" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/muzammil-mulla-a836b81b5/" },
];

export default function Connect() {
  return (
    <section className="connect" aria-labelledby="connect-title">
      <div className="connect-copy">
        <p className="note">06 / Connect</p>
        <div className="contact-links">
          {links.map(({ label, href }) => (
            <a key={href} href={href}>
              <svg aria-hidden="true" className="link-border" viewBox="0 0 200 54" preserveAspectRatio="none">
                <path pathLength="1" d="M3 5Q91 0 197 4l-1 46Q77 53 4 49L2 4m12 49 101-2"/>
              </svg>
              {label}
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" strokeWidth="2">
                <path d={label === email ? "M2 5h20v14H2zM2 5l10 8L22 5" : "M4 20 20 4M6 4h14v14"}/>
              </svg>
            </a>
          ))}
        </div>
      </div>
      <div className="speech-bubble">
        <svg aria-hidden="true" viewBox="0 0 800 240" preserveAspectRatio="none">
          <path fill="var(--paper)" d="M356 187C199 183 12 175 10 97 8 25 196 10 393 9 593 5 790 26 789 97 788 170 605 188 426 188Q420 214 398 233 398 206 374 187Z"/>
          <path strokeWidth="1.2" d="M41 52Q118 4 386 5M537 188q162-4 222-45"/>
        </svg>
        <h2 id="connect-title">DROP ME A LINE<span>.</span></h2>
      </div>
      <div className="workspace" aria-hidden="true">
        <svg className="bench" viewBox="0 0 500 300" strokeWidth="3">
          <path fill="var(--paper)" d="M115 207v-88h9v88zm234 0v-88h9v88zM84 125l302-2-1 29-300 3zm1 37 300-3v27l-300 3z"/>
          <path fill="var(--paper)" d="m103 214-6 84h10l10-84zm252 0 6 84h11l-4-84zM77 205l318-2v11l-318 2z"/>
          <path d="M95 133h42m174 13h59m-67 26h33m7 0h20m-247-1h21m-55 39h68m164-2h68M46 299h373"/>
          <path stroke="var(--blue)" d="M328 33l9-18m2 32 18-14m-13 29 21-3"/>
        </svg>
      </div>
    </section>
  );
}
