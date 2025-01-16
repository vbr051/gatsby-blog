import React from 'react';
import * as styles from './themeswitcher.module.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSun, faMoon, faDesktop } from '@fortawesome/free-solid-svg-icons';

const ThemeSwitcher = () => {
  const [theme, setTheme] = React.useState('system');

  React.useEffect(() => {
    const savedTheme = typeof window !== 'undefined' 
      ? localStorage.getItem('theme') || 'system' 
      : 'system';
    setTheme(savedTheme);
  }, []);

  React.useEffect(() => {
    if (typeof window === 'undefined') return;

    const updateTheme = () => {
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      const currentTheme = theme === 'system' ? systemTheme : theme;
      document.documentElement.setAttribute('data-theme', currentTheme);
      localStorage.setItem('theme', theme);
    };

    updateTheme();

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = () => {
      if (theme === 'system') {
        updateTheme();
      }
    };
    
    mediaQuery.addListener(handleChange);
    return () => mediaQuery.removeListener(handleChange);
  }, [theme]);

  const handleThemeChange = (newTheme) => {
    setTheme(newTheme);
  };

  return (
    <div className={styles.themeSwitcher}>
      <button
        onClick={() => handleThemeChange('light')}
        className={`${styles.themeButton} ${theme === 'light' ? styles.active : ''}`}
        aria-label="Light theme"
      >
        <FontAwesomeIcon icon={faSun} />
      </button>
      <button
        onClick={() => handleThemeChange('dark')}
        className={`${styles.themeButton} ${theme === 'dark' ? styles.active : ''}`}
        aria-label="Dark theme"
      >
        <FontAwesomeIcon icon={faMoon} />
      </button>
      <button
        onClick={() => handleThemeChange('system')}
        className={`${styles.themeButton} ${theme === 'system' ? styles.active : ''}`}
        aria-label="System theme"
      >
        <FontAwesomeIcon icon={faDesktop} />
      </button>
    </div>
  );
};

export default ThemeSwitcher; 