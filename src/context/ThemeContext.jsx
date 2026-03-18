import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const ThemeContext = createContext();

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(() => {
    const savedTheme = localStorage.getItem('pawTheme');
    return savedTheme === 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    localStorage.setItem('pawTheme', isDark ? 'dark' : 'light');
  }, [isDark]);

  const updateStyles = useCallback((css, styleId = "theme-transition-styles") => {
    if (typeof window === "undefined") return;

    let styleElement = document.getElementById(styleId);

    if (!styleElement) {
      styleElement = document.createElement("style");
      styleElement.id = styleId;
      document.head.appendChild(styleElement);
    }

    styleElement.textContent = css;
  }, []);

  const toggleTheme = useCallback((e) => {
    const x = e ? e.clientX : window.innerWidth;
    const y = e ? e.clientY : 0;

    const css = `
      ::view-transition-group(root) {
        animation-duration: 1.5s;
        animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
        pointer-events: none;
      }
            
      ::view-transition-new(root) {
        animation-name: reveal-light;
        pointer-events: none;
      }

      ::view-transition-old(root),
      [data-theme='dark']::view-transition-old(root) {
        animation: none;
        z-index: -1;
        pointer-events: none;
      }
      
      [data-theme='dark']::view-transition-new(root) {
        animation-name: reveal-dark;
        pointer-events: none;
      }

      @keyframes reveal-dark {
        from {
          clip-path: circle(0% at ${x}px ${y}px);
        }
        to {
          clip-path: circle(150vw at ${x}px ${y}px);
        }
      }

      @keyframes reveal-light {
        from {
           clip-path: circle(0% at ${x}px ${y}px);
        }
        to {
          clip-path: circle(150vw at ${x}px ${y}px);
        }
      }
    `;

    updateStyles(css);

    const switchTheme = () => {
      setIsDark((prev) => !prev);
    };

    if (!document.startViewTransition) {
      switchTheme();
      return;
    }

    document.startViewTransition(switchTheme);
  }, [updateStyles]);

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
