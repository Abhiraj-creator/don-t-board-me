const WalkingDog = () => (
  <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="walking-dog-svg">
    {/* Background circle */}
    <circle cx="200" cy="200" r="180" fill="rgba(255,255,255,0.15)" />
    
    {/* Dog body - seen from behind, sketchy green ink style */}
    <g stroke="#4A7A5A" strokeLinecap="round" fill="none">
      {/* Body mass */}
      <path d="M160 180 C140 185 130 210 135 250 C138 275 150 300 170 310 L230 310 C250 300 262 275 265 250 C270 210 260 185 240 180 Z" strokeWidth="3" fill="rgba(74,122,90,0.08)" />

      {/* Fluffy fur texture */}
      <path d="M145 200 C140 215 138 235 142 260" strokeWidth="2.5" />
      <path d="M155 195 C150 215 148 240 152 265" strokeWidth="2" />
      <path d="M255 200 C260 215 262 235 258 260" strokeWidth="2.5" />
      <path d="M245 195 C250 215 252 240 248 265" strokeWidth="2" />
      
      {/* Spine line */}
      <path d="M200 150 C200 170 200 200 200 250" strokeWidth="2" />
      
      {/* Head from behind */}
      <ellipse cx="200" cy="145" rx="45" ry="40" strokeWidth="3" fill="rgba(74,122,90,0.06)" />
      
      {/* Ears */}
      <path d="M160 130 C150 115 148 100 155 90 C162 82 172 88 170 100 L168 120" strokeWidth="2.5" />
      <path d="M240 130 C250 115 252 100 245 90 C238 82 228 88 230 100 L232 120" strokeWidth="2.5" />
      
      {/* Tail - wagging up */}
      <path d="M200 180 C205 160 215 140 230 120 C240 108 250 105 255 112" strokeWidth="3" />
      <path d="M255 112 C258 118 255 125 248 128" strokeWidth="2.5" />
      
      {/* Legs */}
      <path d="M170 310 L165 360 C164 368 168 372 175 370" strokeWidth="3" />
      <path d="M185 312 L188 362 C188 370 192 374 198 372" strokeWidth="3" />
      <path d="M215 312 L212 362 C212 370 208 374 202 372" strokeWidth="3" />
      <path d="M230 310 L235 360 C236 368 232 372 225 370" strokeWidth="3" />
      
      {/* Fur tufts on body */}
      <path d="M175 200 C172 210 173 225 178 240" strokeWidth="1.5" />
      <path d="M225 200 C228 210 227 225 222 240" strokeWidth="1.5" />
      <path d="M190 185 C188 200 189 220 192 240" strokeWidth="1.5" />
      <path d="M210 185 C212 200 211 220 208 240" strokeWidth="1.5" />
    </g>
  </svg>
);

export default WalkingDog;
