const FormWoman = () => (
  <svg viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Woman sitting with clipboard */}
    {/* Body */}
    <ellipse cx="150" cy="220" rx="80" ry="60" fill="#8BBDE0" />
    
    {/* Head */}
    <circle cx="150" cy="120" r="40" fill="#FDDCB5" />
    
    {/* Hair */}
    <path d="M110 115 C108 85 125 70 150 68 C175 70 192 85 190 115 C190 100 185 88 175 82 C165 78 135 78 125 82 C115 88 110 100 110 115" fill="#222" />
    <path d="M110 115 C105 130 108 145 112 150" stroke="#222" strokeWidth="3" fill="none" strokeLinecap="round" />
    <path d="M190 115 C195 130 192 145 188 150" stroke="#222" strokeWidth="3" fill="none" strokeLinecap="round" />
    
    {/* Face */}
    <circle cx="138" cy="118" r="3" fill="#333" />
    <circle cx="162" cy="118" r="3" fill="#333" />
    <path d="M143 132 C148 136 152 136 157 132" stroke="#333" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    
    {/* Arms */}
    <path d="M100 200 C80 195 70 180 75 170 L95 160" stroke="#FDDCB5" strokeWidth="12" strokeLinecap="round" fill="none" />
    <path d="M200 200 C220 190 230 175 225 165" stroke="#FDDCB5" strokeWidth="12" strokeLinecap="round" fill="none" />
    
    {/* Clipboard */}
    <rect x="195" y="150" width="50" height="65" rx="4" fill="#DDD" stroke="#BBB" strokeWidth="1.5" />
    <rect x="208" y="145" width="24" height="10" rx="3" fill="#BBB" />
    <line x1="205" y1="165" x2="235" y2="165" stroke="#CCC" strokeWidth="1.5" />
    <line x1="205" y1="175" x2="235" y2="175" stroke="#CCC" strokeWidth="1.5" />
    <line x1="205" y1="185" x2="225" y2="185" stroke="#CCC" strokeWidth="1.5" />
    
    {/* Pen in hand */}
    <line x1="222" y1="168" x2="235" y2="155" stroke="#E8231A" strokeWidth="2.5" strokeLinecap="round" />
    
    {/* Thought bubble with form icon */}
    <circle cx="100" cy="80" r="20" fill="white" stroke="#DDD" strokeWidth="1" />
    <circle cx="118" cy="95" r="6" fill="white" stroke="#DDD" strokeWidth="1" />
    <circle cx="125" cy="105" r="3" fill="white" stroke="#DDD" strokeWidth="1" />
    {/* Form icon inside bubble */}
    <rect x="90" y="72" width="20" height="16" rx="2" fill="none" stroke="#999" strokeWidth="1.5" />
    <line x1="94" y1="78" x2="106" y2="78" stroke="#999" strokeWidth="1" />
    <line x1="94" y1="82" x2="102" y2="82" stroke="#999" strokeWidth="1" />
  </svg>
);

export default FormWoman;
