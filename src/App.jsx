import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

function App() {
  const { t, i18n } = useTranslation();
  const [theme, setTheme] = useState('light');
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);
  const [dynamicText, setDynamicText] = useState(''); 

  useEffect(() => {
    document.body.classList.toggle('dark-mode', theme === 'dark');
  }, [theme]);

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    setShowLanguageDropdown(false);
  };
  
  const toggleLanguageDropdown = () => {
    setShowLanguageDropdown(!showLanguageDropdown);
  };

  const handleInputChange = (event) => {
    setDynamicText(event.target.value);
  };

  return (
    <div className="main-wrapper">
      <header className="header">
        <nav className="nav-menu">
          <div className="logo"><img src="src/img/Logo.png" alt="Logo" /></div> 
          <div className='header-right-controls'>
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
            <div className='search-control'>
              <img src="src/img/Search.png" alt="Search" />
              <p>{t('search')}</p>
            </div>
            <button className='button-primary'><img src="src/img/user.png" alt="User" />{t('button')}</button> 
          </div>
        </nav>
      </header>
      <section className='hero-section'>
        <div className="hero-content">
          <h1>{t('h1_main')}</h1>
          <p>{t('p_main')}</p>
          <div className="search-input-container">
            <input type="text" placeholder={t('input_placeholder_main')} value={dynamicText}onChange={handleInputChange}/>
            {dynamicText && <p className="dynamic-text-display">{dynamicText}</p>} 
          </div>
        </div>
        <div className="hero-image">
            <img src="src/img/Overlay.png" alt="Food Overlay" /> 
        </div>
      </section>

      <section className="how-it-works-section">
        <h2>{t('section_how_it_works_title')}</h2>
        <div className="steps-container">
          <div className="step-card">
            <img src="src/img/Icon copy.png" alt="Location Icon" className="step-icon" /> 
            <h3>{t('how_it_works_step1_title')}</h3>
            <p>{t('how_it_works_step1_description')}</p>
          </div>
          <div className="step-card">
            <img src="src/img/Icon (1).png" alt="Order Icon" className="step-icon" /> 
            <h3>{t('how_it_works_step2_title')}</h3>
            <p>{t('how_it_works_step2_description')}</p>
          </div>
          <div className="step-card">
            <img src="src/img/Donut.png" alt="Delivery Icon" className="step-icon" /> 
            <h3>{t('how_it_works_step3_title')}</h3>
            <p>{t('how_it_works_step3_description')}</p>
          </div>
        </div>
      </section>

      <section className="popular-items-section">
        <h2>{t('section_popular_items_title')}</h2>
        <div className="items-grid">
          <div className="item-card">
            <img src="src/img/Image (4).png" alt="Burger" className="item-image" /> 
            <h3 className="item-title">{t('item_burger_title')}</h3>
            <p className="item-price">{t('item_burger_price')}</p>
            <button className="add-to-cart-button">Add to cart</button>
          </div>
          <div className="item-card">
            <img src="src/img/Image (5).png" alt="Pizza" className="item-image" /> 
            <h3 className="item-title">{t('item_pizza_title')}</h3>
            <p className="item-price">{t('item_pizza_price')}</p>
            <button className="add-to-cart-button">Add to cart</button>
          </div>
          <div className="item-card">
            <img src="src/img/Rectangle 336 (1).png" alt="Sushi" className="item-image" /> 
            <h3 className="item-title">{t('item_sushi_title')}</h3>
            <p className="item-price">{t('item_sushi_price')}</p>
            <button className="add-to-cart-button">Add to cart</button>
          </div>
          <div className="item-card">
            <img src="src/img/Rectangle 336 (1).png" alt="Pasta" className="item-image" /> 
            <h3 className="item-title">{t('item_pasta_title')}</h3>
            <p className="item-price">{t('item_pasta_price')}</p>
            <button className="add-to-cart-button">Add to cart</button>
          </div>
          <div className="item-card">
            <img src="src/img/Rectangle 336.png" alt="Tacos" className="item-image" /> 
            <h3 className="item-title">{t('item_tacos_title')}</h3>
            <p className="item-price">{t('item_tacos_price')}</p>
            <button className="add-to-cart-button">Add to cart</button>
          </div>
        </div>
      </section>

      <section className="search-by-food-section">
        <h2>{t('section_search_by_food_title')}</h2>
        <div className="categories-grid">
          <div className="category-card">
            <img src="src/img/Rectangle 336.png" alt="Burgers Category" className="category-image" /> 
            <p className="category-title">{t('food_category_burgers')}</p>
          </div>
          <div className="category-card">
            <img src="src/img/Frame 40.png" alt="Pizza Category" className="category-image" /> 
            <p className="category-title">{t('food_category_pizza')}</p>
          </div>
          <div className="category-card">
            <img src="src/img/Rectangle 336 (1).png" alt="Sushi Category" className="category-image" /> 
            <p className="category-title">{t('food_category_sushi')}</p>
          </div>
          <div className="category-card">
            <img src="src/img/Rectangle 336 (2).png" alt="Pasta Category" className="category-image" /> 
            <p className="category-title">{t('food_category_pasta')}</p>
          </div>
          <div className="category-card">
            <img src="src/img/Rectangle 336.png" alt="Tacos Category" className="category-image" /> 
            <p className="category-title">{t('food_category_tacos')}</p>
          </div>
          <div className="category-card">
            <img src="src/img/Rectangle 336 (2).png" alt="Desserts Category" className="category-image" /> 
            <p className="category-title">{t('food_category_desserts')}</p>
          </div>
        </div>
      </section>

      <section className="best-deals-section">
        <div className="best-deals-content">
          <h2>{t('section_best_deals_title')}</h2>
          <p>{t('best_deals_description')}</p>
          <button className="button-secondary">{t('best_deals_button')}</button>
        </div>
        <div className="best-deals-image">
          <img src="src/img/Image (4).png" alt="Best Deals" />
        </div>
      </section>

      <section className="celebrate-parties-section">
        <div className="celebrate-parties-image">
          <img src="src/img/Image (5).png" alt="Celebrate Parties" /> 
        </div>
        <div className="celebrate-parties-content">
          <h2>{t('section_celebrate_parties_title')}</h2>
          <p>{t('celebrate_parties_description')}</p>
          <button className="button-secondary">{t('celebrate_parties_button')}</button>
        </div>
      </section>

      <footer className="footer">
        <p>&copy; 2024 Food Delivery. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
