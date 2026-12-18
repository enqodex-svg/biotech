export function HeroArt() {
  return (
    <svg
      className="hero-art-static"
      viewBox="0 0 640 480"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="hero-bg" cx="50%" cy="45%" r="65%">
          <stop offset="0%" stopColor="#12342a" stopOpacity="0.95" />
          <stop offset="62%" stopColor="#081510" stopOpacity="0.98" />
          <stop offset="100%" stopColor="#050d0a" stopOpacity="1" />
        </radialGradient>
        <radialGradient id="hero-nucleus" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#f0e2c9" />
          <stop offset="55%" stopColor="#d8bd8f" />
          <stop offset="100%" stopColor="#b99b68" />
        </radialGradient>
      </defs>

      <rect width="640" height="480" fill="url(#hero-bg)" />
      <g fill="none" stroke="#8fd6b4" strokeOpacity="0.22">
        <circle cx="320" cy="240" r="170" strokeWidth="1.5" />
        <circle cx="320" cy="240" r="132" strokeWidth="1" strokeDasharray="4 8" />
        <circle cx="320" cy="240" r="82" strokeWidth="1.2" />
      </g>
      <g fill="#4fb3ad" fillOpacity="0.18" stroke="#4fb3ad" strokeOpacity="0.5">
        <circle cx="238" cy="188" r="22" />
        <circle cx="408" cy="300" r="16" />
        <circle cx="392" cy="164" r="11" />
        <circle cx="236" cy="306" r="13" />
      </g>
      <circle cx="320" cy="240" r="62" fill="url(#hero-nucleus)" fillOpacity="0.9" />
      <circle cx="320" cy="240" r="42" fill="#06130f" fillOpacity="0.35" />
      <g fill="#e58b7c" fillOpacity="0.8">
        <circle cx="286" cy="214" r="4" />
        <circle cx="344" cy="258" r="5" />
        <circle cx="318" cy="286" r="3" />
      </g>
      <g fill="#d8bd8f" fillOpacity="0.7">
        <circle cx="178" cy="242" r="3" />
        <circle cx="468" cy="228" r="4" />
        <circle cx="414" cy="372" r="3" />
        <circle cx="210" cy="366" r="2.5" />
      </g>
      <g stroke="#8fd6b4" strokeOpacity="0.35" strokeWidth="1.2">
        <path d="M178 242c34-28 62-34 96-24" />
        <path d="M468 228c-30 22-54 34-92 40" />
        <path d="M414 372c-18-34-44-56-82-70" />
      </g>
    </svg>
  );
}