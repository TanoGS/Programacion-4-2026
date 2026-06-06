import { useEffect } from 'react';

export const useKeyboardShortcut = (key: string, requiresCtrl: boolean, callback: () => void) => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
   
      if (event.key.toLowerCase() === key.toLowerCase() && event.ctrlKey === requiresCtrl) {
        event.preventDefault(); 
        callback();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    
    // Limpia evento
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [key, requiresCtrl, callback]);
};