const BANNERS = [
  { id: 1, title: 'Jan - New Year Promotion', color: '#c41230' },
  { id: 2, title: 'Dec - Furniture Promotion', color: '#2d2d2d' },
  { id: 3, title: 'Oct - Foods sold by boxes', color: '#4a6b5a' },
  { id: 4, title: 'JAN.26 - Gợi ý đồ dùng cho Tết', color: '#8b4513' },
  { id: 5, title: 'Oct - Winter Clothes 2025', color: '#3d5a6c' },
];

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__slider">
        {BANNERS.map((banner, i) => (
          <div
            key={banner.id}
            className="hero__slide"
            style={{
              '--slide-bg': banner.color,
              '--slide-index': i,
            }}
          >
            <div className="hero__slide-content">
              <h2 className="hero__slide-title">{banner.title}</h2>
              <a href="#" className="hero__slide-cta">Khám phá</a>
            </div>
          </div>
        ))}
      </div>
      <div className="hero__dots">
        {BANNERS.map((_, i) => (
          <button key={i} className="hero__dot" aria-label={`Slide ${i + 1}`} />
        ))}
      </div>
    </section>
  );
}
