import { useRef } from 'react';

const CATEGORIES = [
  { label: 'Bàn Ghế & Sofa', href: '#', tint: 'var(--muji-beige)' },
  { label: 'Túi', href: '#', tint: '#e8e0d8' },
  { label: 'Dù & Áo Mưa', href: '#', tint: '#e0e8e4' },
  { label: 'Chăn', href: '#', tint: '#f2ebe5' },
  { label: 'Vali', href: '#', tint: '#e5e2df' },
  { label: 'Gối', href: '#', tint: '#f5f0e8' },
  { label: 'Quạt', href: '#', tint: '#eae8e5' },
  { label: 'Đồ Nội Thất', href: '#', tint: '#e8e4dc' },
  { label: 'Trang Phục Nữ', href: '#', tint: '#f0e8e8' },
  { label: 'Trang Phục Nam', href: '#', tint: '#e5e5e2' },
  { label: 'Nệm', href: '#', tint: '#ebe8e4' },
  { label: 'Vỏ Chăn & Ga & Gối', href: '#', tint: '#edebe8' },
];

const SCROLL_STEP = 200;

export default function FeaturedCategories() {
  const scrollRef = useRef(null);

  const scroll = (dir) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: dir === 'prev' ? -SCROLL_STEP : SCROLL_STEP,
      behavior: 'smooth',
    });
  };

  return (
    <section className="featured-categories">
      <div className="container">
        <h2 className="section-title section-title--center">Sản Phẩm Nổi Bật</h2>
        <div className="featured-categories__wrap">
          <button
            type="button"
            className="featured-categories__arrow featured-categories__arrow--prev"
            onClick={() => scroll('prev')}
            aria-label="Xem trước"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <div className="featured-categories__track" ref={scrollRef}>
            {CATEGORIES.map((cat) => (
              <a key={cat.label} href={cat.href} className="featured-categories__item">
                <div
                  className="featured-categories__img"
                  style={{ '--cat-tint': cat.tint }}
                />
                <span className="featured-categories__label">{cat.label}</span>
              </a>
            ))}
          </div>
          <button
            type="button"
            className="featured-categories__arrow featured-categories__arrow--next"
            onClick={() => scroll('next')}
            aria-label="Xem tiếp"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
