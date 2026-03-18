const DogLogo = ({ color = '#E8231A', size = 50 }) => (
  <svg width={size} height={size * 0.7} viewBox="0 0 100 70" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Running dog silhouette */}
    <path d="M15 45 C15 45 10 35 18 30 C22 27 28 28 30 32 L35 25 C35 25 38 18 45 18 C50 18 55 22 55 22 L65 15 C65 15 70 12 75 15 C78 17 80 22 78 28 L85 25 C85 25 92 22 95 28 C97 32 94 38 90 40 L82 42 C82 42 85 48 80 52 C76 55 70 54 68 50 L55 55 C55 55 50 58 45 55 L35 52 C35 52 28 58 22 55 C18 53 15 48 15 45Z"
      fill={color} />
    {/* Tail */}
    <path d="M12 38 C12 38 5 30 8 22 C10 17 14 15 14 15"
      stroke={color} strokeWidth="3" strokeLinecap="round" fill="none" />
    {/* Eye */}
    <circle cx="72" cy="22" r="2" fill="white" />
    {/* Ear */}
    <path d="M60 15 C60 15 58 8 62 5 C65 3 68 5 68 8 L67 14"
      fill={color} />
    {/* Legs in motion */}
    <path d="M30 52 L25 65" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
    <path d="M42 54 L45 67" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
    <path d="M60 52 L55 65" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
    <path d="M72 50 L78 62" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
  </svg>
);

export default DogLogo;
