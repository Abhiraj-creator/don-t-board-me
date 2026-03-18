const HuggingWoman = () => (
  <svg viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Woman hugging a small brown dog */}
    {/* Woman body */}
    <ellipse cx="150" cy="225" rx="75" ry="55" fill="#8BBDE0" />
    
    {/* Woman head */}
    <circle cx="140" cy="115" r="40" fill="#FDDCB5" />
    
    {/* Hair - long wavy brown */}
    <path d="M100 110 C95 80 115 60 140 58 C165 60 180 75 182 105" stroke="#5C3A1E" strokeWidth="8" fill="none" strokeLinecap="round" />
    <path d="M100 110 C95 130 98 160 105 180" stroke="#5C3A1E" strokeWidth="8" fill="none" strokeLinecap="round" />
    <path d="M182 105 C185 125 183 155 178 175" stroke="#5C3A1E" strokeWidth="7" fill="none" strokeLinecap="round" />
    <path d="M102 125 C98 145 100 168 108 185" stroke="#5C3A1E" strokeWidth="6" fill="none" strokeLinecap="round" />
    <path d="M180 118 C183 138 182 160 175 178" stroke="#5C3A1E" strokeWidth="5" fill="none" strokeLinecap="round" />
    
    {/* Closed eyes (peaceful expression) */}
    <path d="M125 112 C128 108 133 108 136 112" stroke="#333" strokeWidth="2" fill="none" strokeLinecap="round" />
    <path d="M148 112 C151 108 156 108 159 112" stroke="#333" strokeWidth="2" fill="none" strokeLinecap="round" />
    
    {/* Smile */}
    <path d="M132 128 C138 134 148 134 154 128" stroke="#333" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    
    {/* Cheek blush */}
    <circle cx="122" cy="122" r="6" fill="#F5A0A0" opacity="0.4" />
    <circle cx="162" cy="122" r="6" fill="#F5A0A0" opacity="0.4" />
    
    {/* Arms hugging */}
    <path d="M90 200 C75 190 70 175 80 165 C90 155 110 160 120 170" stroke="#FDDCB5" strokeWidth="12" strokeLinecap="round" fill="none" />
    <path d="M210 200 C225 185 228 170 218 160 C208 152 190 158 182 170" stroke="#FDDCB5" strokeWidth="12" strokeLinecap="round" fill="none" />
    
    {/* Small brown dog */}
    <ellipse cx="155" cy="195" rx="35" ry="28" fill="#B07040" />
    <ellipse cx="155" cy="192" rx="32" ry="25" fill="#C88050" />
    
    {/* Dog head */}
    <circle cx="175" cy="170" r="20" fill="#B07040" />
    <circle cx="175" cy="168" r="18" fill="#C88050" />
    
    {/* Dog ears */}
    <ellipse cx="160" cy="158" rx="10" ry="14" fill="#8A5A30" transform="rotate(-20 160 158)" />
    <ellipse cx="192" cy="158" rx="10" ry="14" fill="#8A5A30" transform="rotate(20 192 158)" />
    
    {/* Dog face */}
    <circle cx="170" cy="166" r="3" fill="#333" />
    <circle cx="182" cy="166" r="3" fill="#333" />
    <circle cx="171" cy="164" r="1" fill="white" />
    <circle cx="183" cy="164" r="1" fill="white" />
    <ellipse cx="176" cy="174" rx="5" ry="4" fill="#8A5A30" />
    <ellipse cx="174" cy="173" rx="1.5" ry="1" fill="#6A4A20" />
    
    {/* Dog tongue */}
    <path d="M176 178 C176 184 172 186 170 184" fill="#E88080" stroke="#D06060" strokeWidth="0.5" />
    
    {/* Hearts */}
    <path d="M115 145 C115 142 118 140 120 142 C122 140 125 142 125 145 C125 148 120 152 120 152 C120 152 115 148 115 145" fill="#E8231A" opacity="0.5" />
    <path d="M185 140 C185 137 188 135 190 137 C192 135 195 137 195 140 C195 143 190 147 190 147 C190 147 185 143 185 140" fill="#E8231A" opacity="0.4" />
  </svg>
);

export default HuggingWoman;
