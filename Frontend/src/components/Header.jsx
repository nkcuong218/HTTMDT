import { useState } from 'react';
import { Link } from 'react-router-dom';

const NAV_ITEMS = [
  { label: 'Hàng Mới', href: '/new-arrivals', hasDropdown: false },
  { label: 'Bán Chạy', href: '/bestseller', hasDropdown: false },
  {
    label: 'Quần áo',
    href: '/clothing',
    hasDropdown: true,
    dropdownColumns: [
      {
        title: 'Trang Phục Nữ',
        items: ['Áo Thun', 'Áo Sơ Mi & Áo Kiểu', 'Áo Khoác', 'Váy', 'Đầm', 'Quần Dài', 'Quần Ngắn', 'Đồ Lót', 'Đồ Mặc Nhà & Pyjama', 'GIÁ MỚI HẤP DẪN']
      },
      {
        title: 'Trang Phục Nam',
        items: ['Áo Thun', 'Áo Sơ Mi', 'Áo Khoác', 'Quần', 'Đồ Lót', 'Đồ Mặc Nhà & Pyjama', 'GIÁ MỚI HẤP DẪN']
      },
      {
        title: 'Trang Phục Trẻ Em',
        items: ['Trẻ Em', 'Em Bé', 'Đồ Mặc Nhà & Pyjama', 'Đồ Lót', 'Giày', 'Tất']
      },
      {
        title: 'Túi',
        items: ['Ví', 'Túi xách', 'Ba Lô', 'Vali']
      },
      {
        title: 'Giày & Dép',
        items: ['Giày Sandals', 'Giày Dệt', 'Giày Sneaker', 'Dép']
      },
      {
        title: 'Phụ Kiện',
        items: ['Dù & Áo Mưa', 'Nón & Mũ', 'Mũ Bảo Hiểm', 'Găng Tay', 'Khăn Choàng', 'Phụ Kiện Thời Trang', 'Thắt Lưng', 'Tất']
      },
      {
        title: 'ƯU ĐÃI ĐẶC BIỆT',
        items: ['Hàng Mới', 'Bán Chạy'],
        isSpecial: true
      },
      {
        title: 'Bộ Sưu Tập Linen 2025',
        items: [],
        highlight: true
      },
      {
        title: 'Bộ sưu tập Thu Đông 2025',
        items: [],
        highlight: true
      }
    ]
  },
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

        <Link to="/" className="header__logo">
          <img
            src="https://api.muji.com.vn/media/.renditions/wysiwyg/home_block/MUJI-logo-black-105x68.png"
            alt="MUJI"
            className="header__logo-img"
          />
        </Link>

        <nav className={`header__nav ${menuOpen ? 'header__nav--open' : ''}`}>
          <ul className="header__nav-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.label} className={`header__nav-item ${item.dropdownColumns ? 'header__nav-item--mega' : ''}`}>
                {item.href.startsWith('/') ? (
                  <Link to={item.href} className="header__nav-link">
                    {item.label}
                    {item.hasDropdown && (
                      <svg className="header__nav-caret" width="8" height="6" viewBox="0 0 8 6" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M1 1.5L4 4.5L7 1.5" />
                      </svg>
                    )}
                  </Link>
                ) : (
                  <a href={item.href} className="header__nav-link">
                    {item.label}
                    {item.hasDropdown && (
                      <svg className="header__nav-caret" width="8" height="6" viewBox="0 0 8 6" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M1 1.5L4 4.5L7 1.5" />
                      </svg>
                    )}
                  </a>
                )}

                {item.dropdownColumns && (
                  <div className="mega-menu">
                    <div className="mega-menu__container">
                      <div className="mega-menu__columns">
                        {/* Render standard columns first */}
                        <div className="mega-menu__main-cols">
                          {item.dropdownColumns.filter(col => !col.isSpecial && !col.highlight).map((col, idx) => (
                            <div key={idx} className="mega-menu__col">
                              <h3 className="mega-menu__title">{col.title}</h3>
                              <ul className="mega-menu__list">
                                {col.items.map((subItem, sIdx) => (
                                  <li key={sIdx}>
                                    <a href="#" className="mega-menu__link">{subItem}</a>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>

                        {/* Render Special Offer Column */}
                        <div className="mega-menu__special-col">
                          {item.dropdownColumns.filter(col => col.isSpecial).map((col, idx) => (
                            <div key={idx} className="mega-menu__col mega-menu__col--special">
                              <h3 className="mega-menu__title">{col.title}</h3>
                              <ul className="mega-menu__list">
                                {col.items.map((subItem, sIdx) => (
                                  <li key={sIdx}>
                                    <a href="#" className="mega-menu__link mega-menu__link--bold">{subItem}</a>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Render Bottom Highlights (Collection Links) */}
                      <div className="mega-menu__bottom">
                        {item.dropdownColumns.filter(col => col.highlight).map((col, idx) => (
                          <a key={idx} href="#" className="mega-menu__highlight-link">
                            {col.title}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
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
