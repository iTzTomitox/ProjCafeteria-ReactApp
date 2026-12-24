const Medialuna = ({ transform }) => (
  <g transform={transform}>
    <path d="M-62 26C-66-14-34-44 0-44S66-14 62 26C60 38 46 38 42 27 36 8 20-2 0-2S-36 8-42 27C-46 38-60 38-62 26Z" fill="#D9822B" />
    <path d="M-62 26C-66-14-34-44 0-44S66-14 62 26C58 0 34-26 0-26S-58 0-62 26Z" fill="#F0A545" />
    <path d="M-47-16-33 10M-22-37-14 0M22-37 14 0M47-16 33 10" stroke="#A9551A" strokeWidth="5" strokeLinecap="round" fill="none" />
    <path d="M-10-38C-4-40 6-40 12-38" stroke="#FFD98F" strokeWidth="5" strokeLinecap="round" fill="none" />
  </g>
);

/* El pedido clásico del café porteño: pocillo, medialunas y vasito de soda. */
const HeroIllustration = () => (
  <svg
    className="hero-art"
    viewBox="0 0 680 540"
    role="img"
    aria-label="Un pocillo de café humeante con un vasito de soda y un plato de medialunas sobre una mesa de mármol"
  >
    <defs>
      <clipPath id="cup"><path d="M196 212H444C444 330 404 398 352 398H288C236 398 196 330 196 212Z" /></clipPath>
      <clipPath id="glass"><path d="M52 236H142L132 398H62Z" /></clipPath>
      <clipPath id="top"><ellipse cx="340" cy="424" rx="336" ry="92" /></clipPath>
    </defs>

    <circle cx="340" cy="250" r="236" fill="#FFDB6B" />

    {/* Mesa */}
    <path d="M4 424V446C4 497 154 538 340 538S676 497 676 446V424Z" fill="#2B1510" />
    <ellipse cx="340" cy="424" rx="336" ry="92" fill="#fff" />
    <g clipPath="url(#top)" fill="none" stroke="#D5DFE3" strokeWidth="4" strokeLinecap="round">
      <path d="M20 400C90 440 130 430 190 486S300 500 330 530" />
      <path d="M470 330C500 380 580 372 690 420" />
      <path d="M400 520C440 480 470 500 520 470" />
    </g>

    {/* Vaso de soda */}
    <ellipse cx="118" cy="402" rx="62" ry="13" fill="#D5DFE3" />
    <path d="M52 236H142L132 398H62Z" fill="#E4F2F7" />
    <g clipPath="url(#glass)">
      <path d="M40 274H150V400H40Z" fill="#A9D5E4" />
      <path d="M112 230H150V400H104Z" fill="#7DBBD0" />
      <g fill="#fff">
        <circle cx="78" cy="300" r="5" /><circle cx="96" cy="326" r="4" /><circle cx="82" cy="352" r="6" />
        <circle cx="104" cy="372" r="4" /><circle cx="74" cy="380" r="4" /><circle cx="112" cy="296" r="4" />
      </g>
      <path d="M64 246 70 390" stroke="#fff" strokeWidth="6" />
    </g>
    <ellipse cx="97" cy="236" rx="45" ry="9" fill="#F4FBFD" stroke="#7DBBD0" strokeWidth="3" />

    {/* Vapor */}
    <g className="hero-steam" fill="none" stroke="#fff" strokeWidth="14" strokeLinecap="round">
      <path d="M272 168C246 134 298 112 272 72" />
      <path d="M324 158C294 114 354 88 324 34" />
      <path d="M376 168C350 134 402 112 376 72" />
    </g>

    {/* Plato y pocillo */}
    <ellipse cx="338" cy="424" rx="182" ry="32" fill="#D5DFE3" />
    <ellipse cx="320" cy="410" rx="180" ry="32" fill="#D8321F" />
    <ellipse cx="320" cy="405" rx="180" ry="31" fill="#fff" />
    <ellipse cx="326" cy="404" rx="104" ry="16" fill="#D5DFE3" />
    <path d="M432 246C500 226 520 330 412 342" fill="none" stroke="#C9D3D8" strokeWidth="26" strokeLinecap="round" />
    <path d="M432 241C500 221 520 325 412 337" fill="none" stroke="#fff" strokeWidth="20" strokeLinecap="round" />
    <path d="M196 212H444C444 330 404 398 352 398H288C236 398 196 330 196 212Z" fill="#fff" />
    <g clipPath="url(#cup)">
      <path d="M190 262C260 290 380 290 450 262V290C380 318 260 318 190 290Z" fill="#D8321F" />
      <path d="M392 200H460V410H330C376 380 398 300 392 200Z" fill="#2B1510" opacity=".13" />
    </g>
    <ellipse cx="320" cy="212" rx="124" ry="27" fill="#fff" />
    <ellipse cx="320" cy="214" rx="111" ry="21" fill="#5A2A17" />
    <path d="M214 208C240 190 400 190 426 208 396 200 372 206 340 205S240 200 214 208Z" fill="#2B1510" />
    <path d="M238 219C268 232 372 236 404 218 380 214 356 224 322 221S262 212 238 219Z" fill="#D0924F" />

    {/* Medialunas */}
    <ellipse cx="560" cy="452" rx="106" ry="24" fill="#D5DFE3" />
    <ellipse cx="550" cy="444" rx="104" ry="23" fill="#7DBBD0" />
    <ellipse cx="550" cy="440" rx="104" ry="22" fill="#E4F2F7" />
    <Medialuna transform="translate(576 396) rotate(14)" />
    <Medialuna transform="translate(520 414) rotate(-8)" />
  </svg>
);

export default HeroIllustration;
