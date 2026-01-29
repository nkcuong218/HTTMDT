import { useState, useEffect } from 'react';
import hero1 from '../assets/hero-1.png';
import hero2 from '../assets/hero-2.png';
import hero3 from '../assets/hero-3.png';

const BANNERS = [
  { id: 1, title: 'Nội thất & Trang trí', image: hero1, subtitle: 'Kiến tạo không gian sống tối giản' },
  { id: 2, title: 'Văn phòng phẩm', image: hero2, subtitle: 'Sắp xếp công việc hiệu quả' },
  { id: 3, title: 'Thời trang Thu/Đông', image: hero3, subtitle: 'Chất liệu tự nhiên, bền vững' },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % BANNERS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index) => setCurrentSlide(index);
  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % BANNERS.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + BANNERS.length) % BANNERS.length);

  return (
    <section className="hero">
      <div
        className="hero__slider"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {BANNERS.map((banner) => (
          <div
            key={banner.id}
            className="hero__slide"
            style={{
              backgroundImage: `url(${banner.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <div className="hero__slide-overlay" />
            <div className="hero__slide-content">
              <h2 className="hero__slide-title">{banner.title}</h2>
              <p className="hero__slide-subtitle">{banner.subtitle}</p>
              <a href="#" className="hero__slide-cta">Khám phá</a>
            </div>
          </div>
        ))}
      </div>

      <button className="hero__arrow hero__arrow--prev" onClick={prevSlide} aria-label="Previous Slide">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6" /></svg>
      </button>
      <button className="hero__arrow hero__arrow--next" onClick={nextSlide} aria-label="Next Slide">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6" /></svg>
      </button>

      <div className="hero__dots">
        {BANNERS.map((_, i) => (
          <button
            key={i}
            className={`hero__dot ${i === currentSlide ? 'active' : ''}`}
            onClick={() => goToSlide(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
