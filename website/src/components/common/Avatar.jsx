const SKIN = ["#f1c9a5", "#e0a97d", "#c68863", "#a8704c", "#8a5a3c"];
const HAIR = ["#2b2118", "#3b2a20", "#5a3a22", "#1c1c28", "#7a4b2a"];
const SHIRT = ["#525fe1", "#f26b65", "#2d36bb", "#448bb7", "#57216c", "#1a2d62"];
const BG = [
  ["#ecedff", "#dfe2ff"],
  ["#ffefee", "#ffe0de"],
  ["#eafeff", "#d6f3f7"],
  ["#fdf3fa", "#f6dff0"],
];

function hairBack(style, c) {
  if (style === "long") return <path d="M58 92c-6-44 22-62 42-62s48 18 42 62c-2 24 4 40 8 54H50c4-14 10-30 8-54Z" fill={c} />;
  if (style === "bun") return <circle cx="100" cy="38" r="17" fill={c} />;
  return null;
}
function hairFront(style, c) {
  switch (style) {
    case "long":
      return <path d="M62 84c2-30 20-42 38-42s36 12 38 42c-12-12-28-20-38-20S74 72 62 84Z" fill={c} />;
    case "bun":
      return <path d="M62 86c0-30 18-44 38-44s38 14 38 44c-10-14-26-20-38-20S72 72 62 86Z" fill={c} />;
    case "curly":
      return (
        <g fill={c}>
          {[[66, 66], [80, 52], [100, 46], [120, 52], [134, 66], [64, 86], [136, 86]].map(([x, y]) => <circle key={x + y} cx={x} cy={y} r="15" />)}
        </g>
      );
    case "side":
      return <path d="M62 88c-2-34 20-48 42-46 22 2 34 18 34 46-6-18-20-26-44-26-14 0-24 10-32 26Z" fill={c} />;
    default:
      return <path d="M62 84c0-26 16-40 38-40s38 14 38 40c-8-12-20-18-38-18S70 72 62 84Z" fill={c} />;
  }
}

export function Avatar({ seed = 0, hairStyle, glasses, shirt, className = "avatar", label = "", ...rest }) {
  const styles = ["short", "long", "bun", "curly", "side"];
  const hs = hairStyle ?? styles[seed % styles.length];
  const skin = SKIN[(seed * 2 + 1) % SKIN.length];
  const hair = HAIR[(seed * 3) % HAIR.length];
  const tee = shirt ?? SHIRT[(seed + 1) % SHIRT.length];
  const [b1, b2] = BG[seed % BG.length];
  const specs = glasses ?? seed % 2 === 0;
  const gid = `avbg${seed}${hs}`;
  return (
    <svg viewBox="0 0 200 200" className={className} role={label ? "img" : undefined} aria-label={label || undefined} aria-hidden={label ? undefined : true} {...rest}>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={b1} /><stop offset="1" stopColor={b2} /></linearGradient>
      </defs>
      <rect width="200" height="200" fill={`url(#${gid})`} />
      <circle cx="160" cy="40" r="26" fill="#fff" opacity=".45" />
      {hairBack(hs, hair)}
      <path d="M26 200c0-40 34-60 74-60s74 20 74 60Z" fill={tee} />
      <path d="M82 140l18 22 18-22Z" fill="#fff" opacity=".9" />
      <rect x="88" y="112" width="24" height="32" rx="10" fill={skin} />
      <ellipse cx="100" cy="92" rx="36" ry="40" fill={skin} />
      <ellipse cx="64" cy="94" rx="6" ry="9" fill={skin} />
      <ellipse cx="136" cy="94" rx="6" ry="9" fill={skin} />
      {hairFront(hs, hair)}
      <circle cx="86" cy="94" r="3.4" fill="#2b2118" />
      <circle cx="114" cy="94" r="3.4" fill="#2b2118" />
      {specs && (
        <g fill="none" stroke="#1a2d62" strokeWidth="2.6">
          <circle cx="86" cy="94" r="11" /><circle cx="114" cy="94" r="11" /><path d="M97 94h6" />
        </g>
      )}
      <path d="M88 112q12 10 24 0" fill="none" stroke="#a34a3f" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function HeroIllustration({ className = "hero-illustration" }) {
  return (
    <svg viewBox="0 0 460 560" className={className} role="img" aria-label="Illustration of a smiling student with books and a graduation cap">
      <defs>
        <linearGradient id="hi-shirt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#525fe1" /><stop offset="1" stopColor="#2d36bb" /></linearGradient>
      </defs>
      <path d="M40 560c0-110 90-170 190-170s190 60 190 170Z" fill="url(#hi-shirt)" />
      <path d="M185 392l45 58 45-58Z" fill="#fff" />
      <rect x="196" y="320" width="68" height="84" rx="30" fill="#e0a97d" />
      <path d="M120 230C104 120 170 70 230 70s126 50 110 160c-4 60 10 100 24 138H96c14-38 28-78 24-138Z" fill="#2b2118" />
      <ellipse cx="230" cy="236" rx="92" ry="104" fill="#e0a97d" />
      <ellipse cx="138" cy="244" rx="14" ry="22" fill="#e0a97d" />
      <ellipse cx="322" cy="244" rx="14" ry="22" fill="#e0a97d" />
      <path d="M136 220c4-70 46-104 94-104s90 34 94 104c-24-34-60-50-94-50s-70 16-94 50Z" fill="#2b2118" />
      <g fill="none" stroke="#1a2d62" strokeWidth="6"><circle cx="192" cy="246" r="28" /><circle cx="268" cy="246" r="28" /><path d="M220 246h20" /></g>
      <circle cx="192" cy="246" r="7" fill="#2b2118" /><circle cx="268" cy="246" r="7" fill="#2b2118" />
      <path d="M190 296q40 36 80 0" fill="none" stroke="#a34a3f" strokeWidth="7" strokeLinecap="round" />
      <path d="M230 52L96 108l134 54 134-54Z" fill="#0b104a" />
      <path d="M156 138v34c0 16 34 30 74 30s74-14 74-30v-34l-74 30Z" fill="#1a2d62" />
      <path d="M364 108v62" stroke="#f26b65" strokeWidth="5" strokeLinecap="round" /><circle cx="364" cy="178" r="9" fill="#f26b65" />
      <g>
        <rect x="236" y="430" width="190" height="34" rx="6" fill="#f26b65" />
        <rect x="248" y="398" width="176" height="34" rx="6" fill="#ffb400" />
        <rect x="226" y="366" width="170" height="34" rx="6" fill="#7b86ee" />
        <rect x="236" y="440" width="160" height="5" fill="#fff" opacity=".6" /><rect x="258" y="408" width="140" height="5" fill="#fff" opacity=".6" /><rect x="236" y="376" width="120" height="5" fill="#fff" opacity=".6" />
        <path d="M210 380c-14 0-22 14-22 30l32 8Z" fill="#e0a97d" />
      </g>
    </svg>
  );
}