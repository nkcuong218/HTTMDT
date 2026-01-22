import { useState } from 'react';

const NAV_ITEMS = [
  { label: 'Hàng Mới', href: '#', hasDropdown: false },
  { label: 'Bán Chạy', href: '#', hasDropdown: false },
  { label: 'Quần áo', href: '#', hasDropdown: true },
  { label: 'Sức Khỏe & Làm Đẹp', href: '#', hasDropdown: true },
  { label: 'Gia Dụng', href: '#', hasDropdown: true },
  { label: 'Thực Phẩm', href: '#', hasDropdown: true },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [cartCount] = useState(0);

  return (
    <header className="header">
      <div className="header__inner">
        <button
          className="header__menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <a href="/" className="header__logo">
          <img 
            src="https://api.muji.com.vn/media/.renditions/wysiwyg/home_block/MUJI-logo-black-105x68.png" 
            alt="MUJI" 
            className="header__logo-img"
          />
        </a>

        <nav className={`header__nav ${menuOpen ? 'header__nav--open' : ''}`}>
          <ul className="header__nav-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <a href={item.href} className="header__nav-link">
                  {item.label}
                  {item.hasDropdown && (
                    <svg className="header__nav-caret" width="8" height="6" viewBox="0 0 8 6" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M1 1.5L4 4.5L7 1.5" />
                    </svg>
                  )}
                </a>
              </li>
            ))}
          </ul>
          <button
            className="header__nav-close"
            onClick={() => setMenuOpen(false)}
            aria-label="Đóng menu"
          >
            Đóng
          </button>
        </nav>

        <div className="header__right">
          
          <div className="header__search">
            <svg className="header__search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
            <input
              type="search"
              placeholder="Bạn đang muốn tìm kiếm gì?"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              className="header__search-input"
              aria-label="Tìm kiếm"
            />
            {searchValue && (
              <button
                type="button"
                className="header__search-clear"
                onClick={() => setSearchValue('')}
                aria-label="Xóa"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
          <a href="#cart" className="header__cart" aria-label="Giỏ hàng">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 01-8 0" />
            </svg>
            <span className="header__cart-count">{cartCount}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
