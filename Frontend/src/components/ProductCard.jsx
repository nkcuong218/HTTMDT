import { useState } from 'react';

export default function ProductCard({ product }) {
  const { name, price, salePrice, isNew, discount, image } = product;
  const [wish, setWish] = useState(false);

  const displayPrice = salePrice ? salePrice : price;
  const hasDiscount = !!salePrice;

  return (
    <article className="product-card">
      <a href="#" className="product-card__link">
        <div className="product-card__image-wrap">
          {image ? (
            <img src={image} alt={name} className="product-card__image" />
          ) : (
            <div className="product-card__placeholder" />
          )}
          {isNew && <span className="product-card__badge product-card__badge--new">MỚI</span>}
          {discount && <span className="product-card__badge product-card__badge--sale">{discount}%</span>}
        </div>
        <h3 className="product-card__name">{name}</h3>
        <div className="product-card__bottom">
          <div className="product-card__prices">
            {hasDiscount && (
              <span className="product-card__price-old">{formatPrice(price)}</span>
            )}
            <span className="product-card__price">{formatPrice(displayPrice)}</span>
          </div>
          <button
          type="button"
          className={`product-card__wish ${wish ? 'product-card__wish--on' : ''}`}
          onClick={(e) => { e.preventDefault(); setWish((v) => !v); }}
          aria-label={wish ? 'Bỏ yêu thích' : 'Yêu thích'}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill={wish ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5">
            <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 18.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
          </svg>
        </button>
        </div>
      </a>
    </article>
  );
}

function formatPrice(vnd) {
  if (typeof vnd !== 'number') return vnd;
  return new Intl.NumberFormat('vi-VN', {
    style: 'decimal',
    maximumFractionDigits: 0,
  }).format(vnd) + ' VND';
}
