import { SURPRISE_ANIMATION_ASSETS } from '../config/siteConfig';
import type { SurpriseId } from '../data/content';

interface AnimalAnimationStageProps {
  surpriseId: SurpriseId;
  title: string;
}

function PuppiesScene() {
  return (
    <svg
      viewBox="0 0 480 270"
      className="w-full h-full"
      role="img"
      aria-label="Animação ilustrada de uma cadela brincando carinhosamente com seus dois filhotes em um gramado ensolarado"
    >
      <defs>
        <linearGradient id="puppies-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E0F2FE" />
          <stop offset="100%" stopColor="#FEFCE8" />
        </linearGradient>
      </defs>
      {/* Sky & warm sun */}
      <rect width="480" height="270" fill="url(#puppies-sky)" />
      <circle cx="420" cy="48" r="24" fill="#FDE047" />
      <circle cx="420" cy="48" r="32" fill="#FDE047" opacity="0.25" />

      {/* Rolling green meadow */}
      <path d="M0 175 Q130 148 260 172 T480 165 L480 270 L0 270 Z" fill="#86EFAC" />
      <path d="M0 205 Q160 185 320 205 T480 198 L480 270 L0 270 Z" fill="#4ADE80" />

      {/* Swaying grass tufts */}
      <g className="anim-leaf-sway" stroke="#15803D" strokeWidth="3" strokeLinecap="round" fill="none">
        <path d="M52 225 Q46 208 40 202" />
        <path d="M56 225 Q58 205 64 198" />
      </g>
      <g className="anim-leaf-sway" stroke="#15803D" strokeWidth="3" strokeLinecap="round" fill="none">
        <path d="M418 228 Q412 212 406 206" />
        <path d="M422 228 Q426 210 432 204" />
      </g>

      {/* Little daisies */}
      <g transform="translate(88, 224)">
        <circle cx="0" cy="0" r="4" fill="#FFFFFF" />
        <circle cx="0" cy="0" r="1.8" fill="#FACC15" />
      </g>
      <g transform="translate(362, 232)">
        <circle cx="0" cy="0" r="4.5" fill="#FFFFFF" />
        <circle cx="0" cy="0" r="2" fill="#FACC15" />
      </g>

      {/* Mother Dog (left-center) */}
      <g transform="translate(86, 118)">
        {/* Shadow */}
        <ellipse cx="64" cy="96" rx="58" ry="12" fill="#15803D" opacity="0.2" />
        {/* Wagging tail */}
        <path
          d="M16 58 Q-6 36 8 20"
          stroke="#B45309"
          strokeWidth="11"
          strokeLinecap="round"
          fill="none"
          className="anim-tail-wag"
        />
        {/* Body */}
        <rect x="16" y="42" width="88" height="48" rx="24" fill="#D97706" />
        {/* Chest cream patch */}
        <ellipse cx="86" cy="64" rx="18" ry="16" fill="#FEF3C7" />
        {/* Back & front legs */}
        <rect x="26" y="76" width="14" height="22" rx="7" fill="#B45309" />
        <rect x="80" y="76" width="14" height="22" rx="7" fill="#B45309" />
        <ellipse cx="96" cy="94" rx="11" ry="6" fill="#FEF3C7" />
        {/* Collar */}
        <rect x="74" y="44" width="26" height="8" rx="4" fill="#0284C7" />
        <circle cx="96" cy="53" r="4" fill="#FACC15" />
        {/* Head */}
        <circle cx="96" cy="30" r="25" fill="#F59E0B" />
        {/* Floppy ear */}
        <ellipse cx="77" cy="34" rx="9" ry="17" fill="#92400E" />
        {/* Snout */}
        <ellipse cx="115" cy="36" rx="12" ry="9" fill="#FEF3C7" />
        <ellipse cx="123" cy="33" rx="4.5" ry="3.2" fill="#14261C" />
        {/* Loving eye & smile */}
        <path d="M98 25 Q103 20 108 25" stroke="#14261C" strokeWidth="2.6" fill="none" strokeLinecap="round" />
        <path d="M112 40 Q117 44 121 39" stroke="#14261C" strokeWidth="2" fill="none" strokeLinecap="round" />
      </g>

      {/* Playful Puppy 1 (bouncing near mother) */}
      <g transform="translate(232, 152)">
        <ellipse cx="32" cy="64" rx="26" ry="7" fill="#15803D" opacity="0.2" />
        <g className="anim-puppy-hop">
          <path d="M10 38 Q0 28 5 18" stroke="#D97706" strokeWidth="6" strokeLinecap="round" fill="none" className="anim-tail-wag" />
          <rect x="10" y="28" width="42" height="26" rx="13" fill="#FBBF24" />
          <circle cx="46" cy="20" r="15" fill="#FCD34D" />
          <ellipse cx="35" cy="22" rx="5.5" ry="10" fill="#B45309" />
          <circle cx="50" cy="18" r="2.3" fill="#14261C" />
          <ellipse cx="59" cy="22" rx="3" ry="2.2" fill="#14261C" />
          <path d="M52 26 Q55 29 58 26" stroke="#14261C" strokeWidth="1.7" fill="none" strokeLinecap="round" />
          <rect x="16" y="48" width="7" height="13" rx="3.5" fill="#D97706" />
          <rect x="38" y="48" width="7" height="13" rx="3.5" fill="#D97706" />
        </g>
      </g>

      {/* Playful Puppy 2 (chasing a blue ball on right) */}
      <g transform="translate(316, 158)">
        <ellipse cx="34" cy="60" rx="26" ry="7" fill="#15803D" opacity="0.2" />
        <g className="anim-puppy-hop-delayed">
          <path d="M56 36 Q66 26 62 16" stroke="#78350F" strokeWidth="6" strokeLinecap="round" fill="none" />
          <rect x="14" y="26" width="42" height="26" rx="13" fill="#B45309" />
          <circle cx="18" cy="19" r="14.5" fill="#D97706" />
          <ellipse cx="29" cy="21" rx="5.5" ry="10" fill="#78350F" />
          <circle cx="13" cy="17" r="2.2" fill="#14261C" />
          <ellipse cx="5" cy="21" rx="3" ry="2.2" fill="#14261C" />
          <rect x="18" y="46" width="7" height="12" rx="3.5" fill="#92400E" />
          <rect x="42" y="46" width="7" height="12" rx="3.5" fill="#92400E" />
        </g>
        {/* Little toy ball */}
        <circle cx="-12" cy="52" r="9" fill="#0EA5E9" />
        <path d="M-19 50 Q-12 45 -5 50" stroke="#E0F2FE" strokeWidth="2" fill="none" />
      </g>

      {/* Floating gentle hearts */}
      <g transform="translate(218, 96)" className="anim-heart-rise">
        <path
          d="M10 18 C10 18 2 12.5 2 6.5 C2 3.8 4.2 2 6.6 2 C8.2 2 9.4 2.9 10 4.2 C10.6 2.9 11.8 2 13.4 2 C15.8 2 18 3.8 18 6.5 C18 12.5 10 18 10 18 Z"
          fill="#FB7185"
        />
      </g>
      <g transform="translate(274, 114)" className="anim-heart-rise" style={{ animationDelay: '1.1s' }}>
        <path
          d="M8 14 C8 14 2 9.6 2 5 C2 3 3.6 1.5 5.4 1.5 C6.6 1.5 7.5 2.2 8 3.2 C8.5 2.2 9.4 1.5 10.6 1.5 C12.4 1.5 14 3 14 5 C14 9.6 8 14 8 14 Z"
          fill="#F43F5E"
        />
      </g>
    </svg>
  );
}

function KittensScene() {
  return (
    <svg
      viewBox="0 0 480 270"
      className="w-full h-full"
      role="img"
      aria-label="Animação ilustrada de dois gatinhos bebendo água limpa e fresca em um bebedouro"
    >
      <defs>
        <linearGradient id="kittens-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F0F9FF" />
          <stop offset="100%" stopColor="#E0F2FE" />
        </linearGradient>
      </defs>
      <rect width="480" height="270" fill="url(#kittens-bg)" />

      {/* Warm patio floor */}
      <rect x="0" y="176" width="480" height="94" fill="#FEFCE8" />
      <line x1="0" y1="176" x2="480" y2="176" stroke="#BAE6FD" strokeWidth="3" />

      {/* Potted green plant in background */}
      <g transform="translate(38, 108)">
        <path d="M12 52 L18 72 H46 L52 52 Z" fill="#D97706" />
        <path d="M32 52 C14 40 8 18 24 8 C34 18 36 36 32 52 Z" fill="#22C55E" className="anim-leaf-sway" />
        <path d="M32 52 C50 40 58 20 44 10 C34 22 32 36 32 52 Z" fill="#16A34A" className="anim-leaf-sway" />
      </g>

      {/* Sparkling water droplets above bowl */}
      <g transform="translate(232, 74)" className="anim-gentle-float">
        <path
          d="M10 0 C10 0 20 12 20 19 C20 24.5 15.5 29 10 29 C4.5 29 0 24.5 0 19 C0 12 10 0 10 0 Z"
          fill="#0EA5E9"
        />
        <circle cx="6.5" cy="18" r="2.2" fill="#E0F2FE" />
      </g>

      {/* Clean Water Bowl (center) */}
      <g transform="translate(184, 186)">
        <ellipse cx="56" cy="40" rx="64" ry="12" fill="#0284C7" opacity="0.14" />
        <path d="M8 14 H104 L96 42 C96 48 16 48 16 42 Z" fill="#0284C7" />
        <ellipse cx="56" cy="14" rx="48" ry="12" fill="#7DD3FC" stroke="#FFFFFF" strokeWidth="3" />
        {/* Animated water ripples */}
        <ellipse
          cx="56"
          cy="14"
          rx="22"
          ry="5.5"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2"
          className="anim-water-ripple"
        />
        <ellipse
          cx="56"
          cy="14"
          rx="22"
          ry="5.5"
          fill="none"
          stroke="#E0F2FE"
          strokeWidth="1.8"
          className="anim-water-ripple-delayed"
        />
      </g>

      {/* Orange Tabby Kitten (left, sipping water) */}
      <g transform="translate(88, 118)">
        <ellipse cx="52" cy="98" rx="44" ry="9" fill="#0284C7" opacity="0.12" />
        {/* Tail */}
        <path
          d="M16 74 Q-4 54 12 30"
          stroke="#EA580C"
          strokeWidth="8"
          strokeLinecap="round"
          fill="none"
          className="anim-tail-wag"
        />
        {/* Body */}
        <ellipse cx="48" cy="74" rx="34" ry="22" fill="#FB923C" />
        {/* Paws */}
        <ellipse cx="74" cy="94" rx="10" ry="6" fill="#FFF7ED" />
        <ellipse cx="32" cy="94" rx="10" ry="6" fill="#FFF7ED" />
        {/* Animated head dipping to drink */}
        <g className="anim-kitten-sip">
          <circle cx="84" cy="52" r="20" fill="#FDBA74" />
          <polygon points="68,40 72,22 83,35" fill="#EA580C" />
          <polygon points="84,35 96,23 99,40" fill="#EA580C" />
          <path d="M84 49 Q88 45 92 49" stroke="#14261C" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <polygon points="99,55 95,58 101,59" fill="#E11D48" />
          <path d="M92 60 L104 62 M92 56 L104 55" stroke="#9A3412" strokeWidth="1.3" strokeLinecap="round" />
        </g>
      </g>

      {/* Cream & Gray Kitten (right, sipping water) */}
      <g transform="translate(278, 122)">
        <ellipse cx="58" cy="94" rx="42" ry="9" fill="#0284C7" opacity="0.12" />
        {/* Tail */}
        <path
          d="M94 70 Q114 50 98 26"
          stroke="#64748B"
          strokeWidth="8"
          strokeLinecap="round"
          fill="none"
          className="anim-tail-wag"
        />
        {/* Body */}
        <ellipse cx="62" cy="72" rx="32" ry="21" fill="#CBD5E1" />
        <ellipse cx="66" cy="68" rx="14" ry="12" fill="#F8FAFC" />
        {/* Paws */}
        <ellipse cx="36" cy="90" rx="9" ry="5.5" fill="#FFFFFF" />
        <ellipse cx="78" cy="90" rx="9" ry="5.5" fill="#FFFFFF" />
        {/* Animated head dipping to drink */}
        <g className="anim-kitten-sip-delayed">
          <circle cx="28" cy="50" r="19" fill="#E2E8F0" />
          <polygon points="14,38 17,21 28,34" fill="#64748B" />
          <polygon points="29,34 40,21 43,38" fill="#64748B" />
          <path d="M18 48 Q22 44 26 48" stroke="#14261C" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <polygon points="13,54 17,57 11,58" fill="#F43F5E" />
          <path d="M6 54 L16 55 M6 59 L16 58" stroke="#475569" strokeWidth="1.3" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}

function BirdsScene() {
  return (
    <svg
      viewBox="0 0 480 270"
      className="w-full h-full"
      role="img"
      aria-label="Animação ilustrada de pássaros coloridos bebendo água em um riacho limpo cercado por árvores preservadas"
    >
      <defs>
        <linearGradient id="birds-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#BAE6FD" />
          <stop offset="100%" stopColor="#ECFDF5" />
        </linearGradient>
      </defs>
      <rect width="480" height="270" fill="url(#birds-sky)" />

      {/* Warm sun */}
      <circle cx="88" cy="48" r="22" fill="#FDE047" />

      {/* Lush trees & branches */}
      <rect x="18" y="42" width="24" height="175" rx="8" fill="#78350F" />
      <path d="M36 96 Q128 74 214 92" stroke="#78350F" strokeWidth="11" strokeLinecap="round" fill="none" />
      <g className="anim-leaf-sway">
        <circle cx="44" cy="42" r="46" fill="#16A34A" />
        <circle cx="106" cy="36" r="36" fill="#22C55E" />
        <circle cx="164" cy="52" r="28" fill="#4ADE80" />
      </g>

      <rect x="424" y="64" width="20" height="145" rx="6" fill="#78350F" />
      <g className="anim-leaf-sway">
        <circle cx="432" cy="54" r="44" fill="#15803D" />
        <circle cx="384" cy="68" r="30" fill="#22C55E" />
      </g>

      {/* Riverbank & natural stream */}
      <path d="M0 176 Q140 162 280 178 T480 170 L480 270 L0 270 Z" fill="#86EFAC" />
      <path d="M62 270 Q150 198 250 206 T460 270 Z" fill="#38BDF8" />
      <path d="M128 242 Q220 226 322 246" stroke="#E0F2FE" strokeWidth="3" strokeLinecap="round" fill="none" />

      {/* Smooth river stones */}
      <ellipse cx="168" cy="206" rx="22" ry="11" fill="#94A3B8" />
      <ellipse cx="326" cy="212" rx="26" ry="12" fill="#64748B" />

      {/* Animated water ripples where bird drinks */}
      <ellipse
        cx="226"
        cy="224"
        rx="18"
        ry="5"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        className="anim-water-ripple"
      />
      <ellipse
        cx="226"
        cy="224"
        rx="18"
        ry="5"
        fill="none"
        stroke="#E0F2FE"
        strokeWidth="1.8"
        className="anim-water-ripple-delayed"
      />

      {/* Bird 1: Drinking from the clear stream (perched on stone) */}
      <g transform="translate(154, 158)">
        <g className="anim-bird-drink">
          {/* Legs */}
          <line x1="22" y1="36" x2="22" y2="48" stroke="#B45309" strokeWidth="2.5" />
          <line x1="30" y1="36" x2="30" y2="48" stroke="#B45309" strokeWidth="2.5" />
          {/* Tail */}
          <polygon points="10,28 -8,20 -4,34" fill="#0369A1" />
          {/* Body */}
          <ellipse cx="28" cy="26" rx="20" ry="14" fill="#0EA5E9" />
          <ellipse cx="32" cy="30" rx="13" ry="8" fill="#FEF08A" />
          {/* Wing */}
          <ellipse cx="22" cy="25" rx="11" ry="7" fill="#0284C7" />
          {/* Head & beak dipping toward water */}
          <circle cx="46" cy="18" r="11" fill="#0284C7" />
          <polygon points="56,16 68,21 55,23" fill="#FACC15" />
          <circle cx="49" cy="16" r="2" fill="#FFFFFF" />
          <circle cx="49.5" cy="16" r="1" fill="#14261C" />
        </g>
      </g>

      {/* Bird 2: Colorful yellow-green bird perched on branch fluttering wing */}
      <g transform="translate(136, 48)">
        <line x1="24" y1="32" x2="24" y2="41" stroke="#78350F" strokeWidth="2.2" />
        <line x1="31" y1="32" x2="31" y2="41" stroke="#78350F" strokeWidth="2.2" />
        <polygon points="10,24 -6,16 -2,30" fill="#15803D" />
        <ellipse cx="26" cy="23" rx="18" ry="12" fill="#FACC15" />
        <ellipse cx="24" cy="21" rx="12" ry="7" fill="#22C55E" className="anim-bird-wing" />
        <circle cx="42" cy="14" r="9.5" fill="#FDE047" />
        <polygon points="50,12 59,15 50,18" fill="#EA580C" />
        <circle cx="44" cy="13" r="1.8" fill="#14261C" />
      </g>

      {/* Bird 3: Little blue bird near right stone */}
      <g transform="translate(306, 166)">
        <g className="anim-puppy-hop">
          <line x1="22" y1="32" x2="22" y2="42" stroke="#92400E" strokeWidth="2.2" />
          <line x1="28" y1="32" x2="28" y2="42" stroke="#92400E" strokeWidth="2.2" />
          <polygon points="38,24 52,18 48,30" fill="#0F766E" />
          <ellipse cx="25" cy="23" rx="17" ry="11.5" fill="#14B8A6" />
          <circle cx="12" cy="15" r="9" fill="#0D9488" />
          <polygon points="4,14 -5,17 4,19" fill="#FACC15" />
          <circle cx="10" cy="14" r="1.7" fill="#FFFFFF" />
        </g>
      </g>
    </svg>
  );
}

function DogAndCatScene() {
  return (
    <svg
      viewBox="0 0 480 270"
      className="w-full h-full"
      role="img"
      aria-label="Animação ilustrada de um cachorro e um gato brincando juntos em harmonia no jardim"
    >
      <defs>
        <linearGradient id="friends-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E0F2FE" />
          <stop offset="100%" stopColor="#F0FDF4" />
        </linearGradient>
      </defs>
      <rect width="480" height="270" fill="url(#friends-sky)" />

      {/* Clouds & sun */}
      <circle cx="240" cy="48" r="22" fill="#FDE047" opacity="0.85" />
      <g fill="#FFFFFF" opacity="0.85">
        <circle cx="96" cy="52" r="16" />
        <circle cx="114" cy="48" r="20" />
        <circle cx="134" cy="54" r="15" />
        <circle cx="356" cy="56" r="15" />
        <circle cx="374" cy="50" r="18" />
        <circle cx="392" cy="56" r="14" />
      </g>

      {/* Sunny garden lawn */}
      <path d="M0 182 Q150 160 300 182 T480 174 L480 270 L0 270 Z" fill="#86EFAC" />
      <path d="M0 212 Q180 198 340 214 T480 206 L480 270 L0 270 Z" fill="#4ADE80" />

      {/* Fluttering yellow butterfly between them */}
      <g transform="translate(216, 98)" className="anim-butterfly">
        <ellipse cx="8" cy="10" rx="8" ry="6" fill="#FACC15" transform="rotate(-20 8 10)" />
        <ellipse cx="20" cy="10" rx="8" ry="6" fill="#FACC15" transform="rotate(20 20 10)" />
        <ellipse cx="10" cy="17" rx="5.5" ry="4" fill="#F59E0B" />
        <ellipse cx="18" cy="17" rx="5.5" ry="4" fill="#F59E0B" />
        <rect x="13" y="7" width="2.5" height="14" rx="1.2" fill="#451A03" />
      </g>

      {/* Playful Golden Dog (left) */}
      <g transform="translate(92, 128)">
        <ellipse cx="52" cy="92" rx="44" ry="9" fill="#15803D" opacity="0.2" />
        <g className="anim-puppy-hop">
          <path
            d="M14 54 Q-4 36 8 20"
            stroke="#D97706"
            strokeWidth="9"
            strokeLinecap="round"
            fill="none"
            className="anim-tail-wag"
          />
          <rect x="16" y="42" width="66" height="36" rx="18" fill="#F59E0B" />
          <rect x="24" y="70" width="11" height="19" rx="5.5" fill="#D97706" />
          <rect x="64" y="70" width="11" height="19" rx="5.5" fill="#D97706" />
          {/* Collar */}
          <rect x="60" y="44" width="20" height="6" rx="3" fill="#15803D" />
          {/* Head */}
          <circle cx="80" cy="30" r="21" fill="#FBBF24" />
          <ellipse cx="64" cy="33" rx="7.5" ry="14" fill="#B45309" />
          <circle cx="85" cy="27" r="2.6" fill="#14261C" />
          <ellipse cx="99" cy="32" rx="4" ry="3" fill="#14261C" />
          <path d="M88 37 Q93 41 97 36" stroke="#14261C" strokeWidth="2" fill="none" strokeLinecap="round" />
        </g>
      </g>

      {/* Playful Ginger Cat (right) */}
      <g transform="translate(274, 134)">
        <ellipse cx="50" cy="86" rx="40" ry="9" fill="#15803D" opacity="0.2" />
        <g className="anim-puppy-hop-delayed">
          <path
            d="M84 52 Q104 34 94 14"
            stroke="#EA580C"
            strokeWidth="8"
            strokeLinecap="round"
            fill="none"
            className="anim-tail-wag"
          />
          <ellipse cx="54" cy="56" rx="31" ry="20" fill="#FB923C" />
          <rect x="28" y="68" width="9" height="16" rx="4.5" fill="#FFF7ED" />
          <rect x="66" y="68" width="9" height="16" rx="4.5" fill="#FFF7ED" />
          {/* Head */}
          <circle cx="24" cy="34" r="19" fill="#FDBA74" />
          <polygon points="10,22 14,5 24,18" fill="#EA580C" />
          <polygon points="25,18 35,5 39,22" fill="#EA580C" />
          <circle cx="17" cy="32" r="2.4" fill="#14261C" />
          <circle cx="29" cy="32" r="2.4" fill="#14261C" />
          <polygon points="23,36 20,39 26,39" fill="#E11D48" />
          <path d="M4 36 L14 37 M4 40 L14 39 M32 37 L42 36 M32 39 L42 40" stroke="#9A3412" strokeWidth="1.3" strokeLinecap="round" />
        </g>
      </g>

      {/* Joy heart rising */}
      <g transform="translate(232, 136)" className="anim-heart-rise">
        <path
          d="M9 16 C9 16 2 11 2 5.8 C2 3.4 4 1.8 6.1 1.8 C7.5 1.8 8.5 2.6 9 3.8 C9.5 2.6 10.5 1.8 11.9 1.8 C14 1.8 16 3.4 16 5.8 C16 11 9 16 9 16 Z"
          fill="#E11D48"
        />
      </g>
    </svg>
  );
}

/**
 * Componente modular de cena animada.
 * Se um arquivo externo (GIF, WebP animado) for configurado em
 * `SURPRISE_ANIMATION_ASSETS`, ele é exibido automaticamente no lugar
 * da animação SVG/CSS nativa — facilitando futuras atualizações.
 */
export function AnimalAnimationStage({ surpriseId, title }: AnimalAnimationStageProps) {
  const customAssetUrl = SURPRISE_ANIMATION_ASSETS[surpriseId];

  if (customAssetUrl) {
    return (
      <div className="w-full aspect-video rounded-2xl overflow-hidden bg-[#F2FBF4] border border-[#14261C]/10">
        <img
          src={customAssetUrl}
          alt={title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  return (
    <div className="w-full aspect-video rounded-2xl overflow-hidden bg-[#F2FBF4] border border-[#14261C]/10">
      {surpriseId === 'puppies' && <PuppiesScene />}
      {surpriseId === 'kittens' && <KittensScene />}
      {surpriseId === 'birds' && <BirdsScene />}
      {surpriseId === 'dogAndCat' && <DogAndCatScene />}
    </div>
  );
}
