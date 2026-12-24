export default function Character() {
  return (
    <div className="guide">
      <svg viewBox="0 0 320 70" className="ink-trail" aria-hidden="true">
        <g fill="currentColor" stroke="none">
          <path d="M320 57Q270 51 224 44T95 51Q185 40 198 57T320 57"/>
          <path d="M308 59Q229 57 164 37T28 35Q95 20 156 37T308 59" opacity=".48"/>
          <circle cx="178" cy="35" r="3"/><circle cx="129" cy="52" r="2"/>
          <circle cx="64" cy="24" r="3"/><circle cx="48" cy="18" r="1.6"/>
          <circle cx="252" cy="35" r="4"/><circle cx="235" cy="29" r="1.6"/>
        </g>
        <path strokeWidth="1.6" d="M318 56C240 70 213 9 159 11S136 59 169 35 106 4 1 37M301 60Q248 64 208 57T61 60"/>
      </svg>
      <div className="shadow-ink" />
      <div className="actor">
        <canvas width="400" height="400" role="img" aria-label="Muzammil in a cap, jacket and sneakers" />
      </div>
      <div className="dust" aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => <i key={i} />)}
      </div>
      <p hidden role="alert">Character artwork could not load.</p>
    </div>
  );
}
