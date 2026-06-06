import { useEffect } from 'react';
import { useLocalStorage } from './useLocalStorage';

export const useDarkMode = () => {
 
  const [isDarkMode, setIsDarkMode] = useLocalStorage<boolean>('modoOscuro', false);

  
  useEffect(() => {
    const htmlElement = document.documentElement;
    
    if (isDarkMode) {
      htmlElement.classList.add('dark');
    } else {
      htmlElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  
  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

 
  return [isDarkMode, toggleDarkMode] as const;
};