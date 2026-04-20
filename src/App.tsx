
import { useEffect } from 'react';

import MetroBruinPage from "./pages/MetroBruinPage";

const App = () => {
  // Handle mobile viewport height issues
  useEffect(() => {
    const setVH = () => {
      const vh = window.innerHeight * 0.01;
      document.documentElement.style.setProperty('--vh', `${vh}px`);
    };
    
    setVH();
    window.addEventListener('resize', setVH);
    window.addEventListener('orientationchange', setVH);
    
    return () => {
      window.removeEventListener('resize', setVH);
      window.removeEventListener('orientationchange', setVH);
    };
  }, []);

  return (
    <div className="fixed inset-0 h-[100dvh] w-screen overflow-hidden">
      <MetroBruinPage />
    </div>
  );
};

export default App;
