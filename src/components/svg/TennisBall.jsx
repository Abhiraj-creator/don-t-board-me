const TennisBall = ({ size = 80, color = '#F5D800', opacity = 1, className = '' }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ opacity }}>
    <circle cx="50" cy="50" r="48" fill={color} />
    {/* Tennis ball seam lines */}
    <path d="M20 15 C25 35 25 65 20 85" stroke={color === '#F5D800' ? '#E5C800' : 'rgba(255,255,255,0.4)'} strokeWidth="2.5" fill="none" strokeLinecap="round" />
    <path d="M80 15 C75 35 75 65 80 85" stroke={color === '#F5D800' ? '#E5C800' : 'rgba(255,255,255,0.4)'} strokeWidth="2.5" fill="none" strokeLinecap="round" />
    <path d="M15 30 C35 25 65 25 85 30" stroke={color === '#F5D800' ? '#E5C800' : 'rgba(255,255,255,0.4)'} strokeWidth="2" fill="none" strokeLinecap="round" />
    <path d="M15 70 C35 75 65 75 85 70" stroke={color === '#F5D800' ? '#E5C800' : 'rgba(255,255,255,0.4)'} strokeWidth="2" fill="none" strokeLinecap="round" />
  </svg>
);

export default TennisBall;
