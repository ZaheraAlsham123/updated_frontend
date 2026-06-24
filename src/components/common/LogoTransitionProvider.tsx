import { createContext, useContext, useState, ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import './LogoTransition.css';

interface TransitionContextType {
  navigateTo: (path: string) => void;
}

const TransitionContext = createContext<TransitionContextType | undefined>(undefined);

export function useLogoTransition() {
  const context = useContext(TransitionContext);
  if (!context) {
    throw new Error('useLogoTransition must be used within a LogoTransitionProvider');
  }
  return context;
}

export default function LogoTransitionProvider({ children }: { children: ReactNode }) {
  const [isActive, setIsActive] = useState(false);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const navigate = useNavigate();

  const navigateTo = (path: string) => {
    // 1. Show overlay
    setIsActive(true);
    setIsFadingOut(false);

    // 2. Wait for overlay to cover screen, then navigate
    setTimeout(() => {
      navigate(path);
      // Scroll to top instantly since we are behind an overlay
      window.scrollTo(0, 0);

      // 3. Start fading out
      setTimeout(() => {
        setIsFadingOut(true);
        
        // 4. Remove overlay completely
        setTimeout(() => {
          setIsActive(false);
          setIsFadingOut(false);
        }, 600); // Wait for CSS fade out animation
      }, 300); // Give new page a tiny bit of time to render
    }, 600); // Wait for CSS fade in animation
  };

  return (
    <TransitionContext.Provider value={{ navigateTo }}>
      {children}
      {isActive && (
        <div className={`logo-transition-overlay ${isFadingOut ? 'fade-out' : 'fade-in'}`}>
          <div className="transition-content">
            <img src="/logo.png" alt="أكاديمية المسار" className="transition-logo" />
            <div className="loader-dots">
              <span className="dot dot-1"></span>
              <span className="dot dot-2"></span>
              <span className="dot dot-3"></span>
            </div>
          </div>
        </div>
      )}
    </TransitionContext.Provider>
  );
}
