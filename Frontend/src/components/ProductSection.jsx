import { useRef } from 'react';
import ProductCard from './ProductCard';

const SCROLL_STEP = 260;

export default function ProductSection({ title, products, viewMoreHref = '#' }) {
  const scrollRef = useRef(null);

  const scroll = (dir) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: dir === 'prev' ? -SCROLL_STEP : SCROLL_STEP,
      behavior: 'smooth',
    });
  };

  return (
    <section className="product-section">
      <div className="container">
        <div className="product-section__head">
          <h2 className="section-title">{title}</h2>
          <a href={viewMoreHref} className="product-section__view-more">Xem Thêm</a>
        </div>
        <div className="product-section__wrap">
          <button
            type="button"
            className="product-section__arrow product-section__arrow--prev"
            onClick={() => scroll('prev')}
            aria-label="Xem trước"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <div className="product-section__track" ref={scrollRef}>
            {products.map((p, i) => (
              <ProductCard key={p.id || i} product={p} />
            ))}
          </div>
          <button
            type="button"
            className="product-section__arrow product-section__arrow--next"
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
