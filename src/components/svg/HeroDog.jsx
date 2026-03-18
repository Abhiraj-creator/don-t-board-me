import { useEffect, useRef } from 'react';

const HeroDog = () => {
  const svgRef = useRef(null);
  const leashRef = useRef(null);

  useEffect(() => {
    // Animate brush strokes drawing in
    const paths = svgRef.current?.querySelectorAll('.brush-stroke');
    paths?.forEach((path, i) => {
      const length = path.getTotalLength?.() || 200;
      path.style.strokeDasharray = length;
      path.style.strokeDashoffset = length;
      path.style.animation = `drawStroke 1.5s ease-out ${0.1 * i}s forwards`;
    });
  }, []);

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 650 800"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="hero-dog-svg"
    >
      <style>{`
        @keyframes drawStroke {
          to { stroke-dashoffset: 0; }
        }
        @keyframes swingLeash {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(2deg); }
          75% { transform: rotate(-2deg); }
        }
        .leash-group {
          transform-origin: 325px 275px;
          animation: swingLeash 3s ease-in-out infinite;
        }
        @keyframes breathe {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.008); }
        }
        .body-group {
          transform-origin: center;
          animation: breathe 4s ease-in-out infinite;
        }
        .ear-flop {
          transform-origin: top;
          animation: earFlop 5s ease-in-out infinite;
        }
        @keyframes earFlop {
          0%, 100% { transform: rotate(0deg); }
          30% { transform: rotate(3deg); }
          60% { transform: rotate(-2deg); }
        }
      `}</style>

      <defs>
        {/* Subtle shadow filter */}
        <filter id="dogShadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="8" stdDeviation="15" floodColor="rgba(0,0,0,0.08)" />
        </filter>
        {/* Texture filter for hand-drawn feel */}
        <filter id="roughen">
          <feTurbulence type="turbulence" baseFrequency="0.04" numOctaves="3" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.5" />
        </filter>
      </defs>

      <g className="body-group" filter="url(#dogShadow)">
        {/* Main body - fluffy Old English Sheepdog */}
        <ellipse cx="325" cy="400" rx="235" ry="290" fill="#FAFAFA" />
        <ellipse cx="325" cy="370" rx="215" ry="265" fill="white" />
        
        {/* Additional body fluff layers */}
        <ellipse cx="310" cy="380" rx="200" ry="250" fill="#F8F8F8" opacity="0.5" />
        <ellipse cx="340" cy="385" rx="195" ry="245" fill="white" opacity="0.4" />

        {/* Head top fluffy hair */}
        <ellipse cx="325" cy="150" rx="170" ry="110" fill="white" />
        <ellipse cx="325" cy="130" rx="155" ry="95" fill="#FAFAFA" />
        <ellipse cx="325" cy="118" rx="145" ry="88" fill="white" />
        <ellipse cx="320" cy="125" rx="130" ry="80" fill="#FDFDFD" />

        {/* Fluffy hair tufts - thick black brush strokes */}
        <path className="brush-stroke" d="M232 85 C237 58 248 40 255 72" stroke="#111" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path className="brush-stroke" d="M270 68 C273 35 284 22 290 58" stroke="#111" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path className="brush-stroke" d="M310 52 C316 28 324 16 328 50" stroke="#111" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path className="brush-stroke" d="M355 62 C358 32 368 24 365 58" stroke="#111" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path className="brush-stroke" d="M392 78 C398 48 406 38 403 75" stroke="#111" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path className="brush-stroke" d="M208 105 C204 78 210 65 216 98" stroke="#111" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path className="brush-stroke" d="M420 98 C426 72 432 62 428 94" stroke="#111" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path className="brush-stroke" d="M250 78 C248 55 255 42 258 70" stroke="#111" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path className="brush-stroke" d="M375 72 C378 45 385 35 382 68" stroke="#111" strokeWidth="3.5" strokeLinecap="round" fill="none" />

        {/* Face fur strokes - left side */}
        <path className="brush-stroke" d="M190 160 C178 185 172 215 178 248" stroke="#111" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path className="brush-stroke" d="M208 168 C198 198 195 225 202 258" stroke="#111" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path className="brush-stroke" d="M225 162 C218 192 214 218 220 250" stroke="#111" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path className="brush-stroke" d="M175 190 C166 215 162 245 170 275" stroke="#111" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path className="brush-stroke" d="M198 175 C190 200 188 230 195 260" stroke="#111" strokeWidth="3" strokeLinecap="round" fill="none" />

        {/* Face fur strokes - right side */}
        <path className="brush-stroke" d="M460 160 C472 185 478 215 472 248" stroke="#111" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path className="brush-stroke" d="M442 168 C452 198 455 225 448 258" stroke="#111" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path className="brush-stroke" d="M425 162 C432 192 436 218 430 250" stroke="#111" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path className="brush-stroke" d="M475 190 C484 215 488 245 480 275" stroke="#111" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path className="brush-stroke" d="M452 175 C460 200 462 230 455 260" stroke="#111" strokeWidth="3" strokeLinecap="round" fill="none" />

        {/* Center face fur */}
        <path className="brush-stroke" d="M285 138 C282 168 278 195 284 225" stroke="#111" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path className="brush-stroke" d="M365 138 C368 168 372 195 366 225" stroke="#111" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path className="brush-stroke" d="M262 148 C255 178 252 205 260 238" stroke="#111" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path className="brush-stroke" d="M388 148 C395 178 398 205 390 238" stroke="#111" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path className="brush-stroke" d="M305 128 C302 155 300 180 304 210" stroke="#111" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <path className="brush-stroke" d="M345 128 C348 155 350 180 346 210" stroke="#111" strokeWidth="2.5" strokeLinecap="round" fill="none" />

        {/* Big nose with highlight */}
        <ellipse cx="325" cy="265" rx="34" ry="28" fill="#111" />
        <ellipse cx="315" cy="258" rx="8" ry="5" fill="#333" opacity="0.35" />
        <ellipse cx="320" cy="254" rx="4" ry="3" fill="#555" opacity="0.2" />

        {/* Nostrils */}
        <ellipse cx="314" cy="268" rx="5" ry="4" fill="#222" />
        <ellipse cx="336" cy="268" rx="5" ry="4" fill="#222" />

        {/* Mouth */}
        <path d="M305 290 C315 300 335 300 345 290" stroke="#111" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <path d="M325 275 L325 290" stroke="#111" strokeWidth="2" strokeLinecap="round" fill="none" />

        {/* Ear tufts with flop animation */}
        <g className="ear-flop">
          <path className="brush-stroke" d="M185 125 C176 145 172 170 180 200" stroke="#111" strokeWidth="5.5" strokeLinecap="round" fill="none" />
          <path className="brush-stroke" d="M195 130 C188 152 185 178 192 205" stroke="#111" strokeWidth="4" strokeLinecap="round" fill="none" />
        </g>
        <g className="ear-flop" style={{ animationDelay: '0.5s' }}>
          <path className="brush-stroke" d="M465 125 C474 145 478 170 470 200" stroke="#111" strokeWidth="5.5" strokeLinecap="round" fill="none" />
          <path className="brush-stroke" d="M455 130 C462 152 465 178 458 205" stroke="#111" strokeWidth="4" strokeLinecap="round" fill="none" />
        </g>

        {/* Body fur strokes */}
        <path className="brush-stroke" d="M210 340 C204 385 200 430 208 475" stroke="#111" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path className="brush-stroke" d="M235 328 C228 372 225 420 232 468" stroke="#111" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path className="brush-stroke" d="M440 340 C446 385 450 430 442 475" stroke="#111" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path className="brush-stroke" d="M415 328 C422 372 425 420 418 468" stroke="#111" strokeWidth="3.5" strokeLinecap="round" fill="none" />

        {/* Side fluff strokes */}
        <path className="brush-stroke" d="M162 270 C150 305 146 348 155 390" stroke="#111" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path className="brush-stroke" d="M488 270 C500 305 504 348 495 390" stroke="#111" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path className="brush-stroke" d="M175 310 C165 340 162 375 168 410" stroke="#111" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path className="brush-stroke" d="M475 310 C485 340 488 375 482 410" stroke="#111" strokeWidth="3" strokeLinecap="round" fill="none" />

        {/* Belly fur */}
        <path className="brush-stroke" d="M260 420 C255 445 258 470 265 490" stroke="#111" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <path className="brush-stroke" d="M390 420 C395 445 392 470 385 490" stroke="#111" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <path className="brush-stroke" d="M300 410 C298 440 300 465 305 488" stroke="#111" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path className="brush-stroke" d="M350 410 C352 440 350 465 345 488" stroke="#111" strokeWidth="2" strokeLinecap="round" fill="none" />

        {/* Paws */}
        <ellipse cx="235" cy="650" rx="42" ry="24" fill="white" stroke="#111" strokeWidth="3.5" />
        <ellipse cx="415" cy="650" rx="42" ry="24" fill="white" stroke="#111" strokeWidth="3.5" />
        <ellipse cx="285" cy="662" rx="36" ry="22" fill="white" stroke="#111" strokeWidth="3" />
        <ellipse cx="365" cy="662" rx="36" ry="22" fill="white" stroke="#111" strokeWidth="3" />

        {/* Paw toe details */}
        <path d="M218 648 C222 638 228 635 232 645" stroke="#111" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <path d="M238 646 C242 636 248 633 252 643" stroke="#111" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <path d="M398 648 C402 638 408 635 412 645" stroke="#111" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <path d="M418 646 C422 636 428 633 432 643" stroke="#111" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <path d="M270 660 C274 650 280 648 284 658" stroke="#111" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M350 660 C354 650 360 648 364 658" stroke="#111" strokeWidth="2" strokeLinecap="round" fill="none" />
      </g>

      {/* Red leash - animated swing */}
      <g className="leash-group" ref={leashRef}>
        <path
          d="M325 290 C322 330 302 405 275 510 C255 580 235 640 222 720 C218 745 215 765 212 790"
          stroke="#E8231A"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
          className="brush-stroke"
        />
        {/* Leash loop */}
        <circle cx="212" cy="782" r="14" stroke="#E8231A" strokeWidth="4.5" fill="none" />
        {/* Leash clip at top */}
        <rect x="320" y="285" width="10" height="6" rx="2" fill="#888" />
      </g>
    </svg>
  );
};

export default HeroDog;
