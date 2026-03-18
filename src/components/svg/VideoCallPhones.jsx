const VideoCallPhones = () => (
  <svg viewBox="0 0 300 280" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Phone 1 - left */}
    <rect x="30" y="40" width="110" height="200" rx="14" fill="#5AACDE" stroke="#3888BE" strokeWidth="2" />
    <rect x="38" y="54" width="94" height="170" rx="6" fill="#2A5A82" />
    {/* Person 1 on screen */}
    <circle cx="85" cy="110" r="22" fill="#E8534A" />
    <circle cx="85" cy="95" r="14" fill="#FDDCB5" />
    <ellipse cx="85" cy="130" rx="20" ry="18" fill="#E8534A" />
    {/* Person arms waving */}
    <path d="M65 125 C55 115 50 108 55 100" stroke="#FDDCB5" strokeWidth="5" strokeLinecap="round" fill="none" />
    <path d="M105 125 C115 118 118 112 115 105" stroke="#FDDCB5" strokeWidth="5" strokeLinecap="round" fill="none" />
    {/* Leaves decoration */}
    <path d="M50 175 C45 168 48 158 55 155" stroke="#6BAF6B" strokeWidth="2" fill="none" strokeLinecap="round" />
    <path d="M55 155 C60 150 65 152 62 160" stroke="#6BAF6B" strokeWidth="2" fill="none" strokeLinecap="round" />
    <path d="M110 180 C115 172 112 162 105 158" stroke="#6BAF6B" strokeWidth="2" fill="none" strokeLinecap="round" />
    
    {/* Phone 2 - right (slightly tilted) */}
    <g transform="rotate(5 230 140)">
      <rect x="160" y="40" width="110" height="200" rx="14" fill="#5AACDE" stroke="#3888BE" strokeWidth="2" />
      <rect x="168" y="54" width="94" height="170" rx="6" fill="#2A5A82" />
      {/* Person 2 on screen */}
      <circle cx="215" cy="108" r="22" fill="#E8A0C0" />
      <circle cx="215" cy="92" r="14" fill="#FDDCB5" />
      <ellipse cx="215" cy="128" rx="20" ry="18" fill="#E8A0C0" />
      {/* Waving */}
      <path d="M195 122 C185 112 182 105 188 98" stroke="#FDDCB5" strokeWidth="5" strokeLinecap="round" fill="none" />
      {/* Decoration */}
      <path d="M180 178 C175 170 178 160 185 155" stroke="#6BAF6B" strokeWidth="2" fill="none" strokeLinecap="round" />
    </g>
    
    {/* Connection sparkles between phones */}
    <circle cx="148" cy="100" r="3" fill="#FFD700" />
    <circle cx="155" cy="120" r="2" fill="#FFD700" />
    <circle cx="142" cy="135" r="2.5" fill="#FFD700" />
    
    {/* Hearts floating */}
    <path d="M140 75 C140 72 143 70 145 72 C147 70 150 72 150 75 C150 78 145 82 145 82 C145 82 140 78 140 75" fill="#E8534A" opacity="0.6" />
    <path d="M152 155 C152 152 155 150 157 152 C159 150 162 152 162 155 C162 158 157 162 157 162 C157 162 152 158 152 155" fill="#E8534A" opacity="0.4" />
  </svg>
);

export default VideoCallPhones;
