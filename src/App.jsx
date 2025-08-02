import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import imageSrc from './Rectangle 24.png';

function App() {
  const { t, i18n } = useTranslation();
  const [theme, setTheme] = useState('light');
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('dark-mode', theme === 'dark');
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    setShowLanguageDropdown(false);
  };
  
  const toggleLanguageDropdown = () => {
    setShowLanguageDropdown(!showLanguageDropdown);
  };

  return (
    <div className="app-container">
      <div className="card">
        <div className="card-content">
          <header className="header">
            <div className="logo">{t('logo')}</div>
            <nav className="nav-menu">
              <a href="#" className="nav-link">{t('home')}</a>
              <a href="#" className="nav-link">{t('about')}</a>
              <a href="#" className="nav-link">{t('projects')}</a>
                            <button onClick={toggleTheme} className="language-button">
                {theme === 'light' ? t('lightMode') : t('darkMode')}
              </button>

              <div className="dropdown-language">
                <button onClick={toggleLanguageDropdown} className="language-button">
                  {i18n.language.toUpperCase()} 
                </button>
                {showLanguageDropdown && (
                  <ul className="language-list">
                    <li onClick={() => changeLanguage('en')}>English</li>
                    <li onClick={() => changeLanguage('uz')}>Uzbek</li>
                    <li onClick={() => changeLanguage('ru')}>Russian</li>
                  </ul>
                )}
              </div>
            </nav>
          </header>
          
          <div className='flex'>
            <div>
            <h1>{t('headerTitle')}</h1>
            <p>{t('description')}</p>
            <a href="#" className="call-to-action">{t('buttonText')}</a>
            </div>
            <div className="card-image-wrapper">
              <img src={imageSrc} alt="Neon street" className="card-image" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;