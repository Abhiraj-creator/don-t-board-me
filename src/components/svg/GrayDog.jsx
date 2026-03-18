const GrayDog = () => (
  <svg viewBox="0 0 300 250" fill="none" xmlns="http://www.w3.org/2000/svg" className="gray-dog-svg">
    {/* Round blob body */}
    <ellipse cx="150" cy="200" rx="130" ry="80" fill="#9AACB8" />
    <ellipse cx="150" cy="195" rx="125" ry="76" fill="#A8BAC5" />
    
    {/* Head */}
    <ellipse cx="150" cy="130" rx="85" ry="75" fill="#9AACB8" />
    <ellipse cx="150" cy="125" rx="80" ry="70" fill="#A8BAC5" />
    
    {/* Subtle shading */}
    <ellipse cx="145" cy="140" rx="70" ry="60" fill="#B0C0CB" opacity="0.5" />
    
    {/* Ears */}
    <ellipse cx="80" cy="85" rx="30" ry="40" fill="#8A9CA8" transform="rotate(-15 80 85)" />
    <ellipse cx="220" cy="85" rx="30" ry="40" fill="#8A9CA8" transform="rotate(15 220 85)" />
    <ellipse cx="82" cy="88" rx="22" ry="30" fill="#9AACB8" transform="rotate(-15 80 85)" />
    <ellipse cx="218" cy="88" rx="22" ry="30" fill="#9AACB8" transform="rotate(15 220 85)" />
    
    {/* Eyes */}
    <circle cx="120" cy="115" r="12" fill="#333" />
    <circle cx="180" cy="115" r="12" fill="#333" />
    <circle cx="123" cy="111" r="4" fill="white" />
    <circle cx="183" cy="111" r="4" fill="white" />
    
    {/* Nose */}
    <ellipse cx="150" cy="145" rx="15" ry="12" fill="#555" />
    <ellipse cx="146" cy="142" rx="4" ry="3" fill="#777" opacity="0.5" />
    
    {/* Mouth */}
    <path d="M140 155 C145 162 155 162 160 155" stroke="#555" strokeWidth="2" strokeLinecap="round" fill="none" />
    
    {/* Whiskers */}
    <line x1="100" y1="140" x2="65" y2="135" stroke="#8A9CA8" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="100" y1="148" x2="62" y2="150" stroke="#8A9CA8" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="200" y1="140" x2="235" y2="135" stroke="#8A9CA8" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="200" y1="148" x2="238" y2="150" stroke="#8A9CA8" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export default GrayDog;
